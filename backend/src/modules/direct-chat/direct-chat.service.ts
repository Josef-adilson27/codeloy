import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProjectMessageType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ChatSseService } from '../sse/chat-sse.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import {
  ALLOWED_FILE_MIME_TYPES,
  MAX_CHAT_FILE_SIZE,
} from '../cloudinary/chat-file.constants';
import { DirectMessageResponseDto } from './dto/direct-message-response.dto';
import { DirectMessageHistoryDto } from './dto/direct-message-history.dto';
import { DirectConversationDto } from './dto/direct-conversation.dto';

@Injectable()
export class DirectChatService {
  constructor(
    private prisma: PrismaService,
    private chatSse: ChatSseService,
    private cloudinaryService: CloudinaryService,
  ) {}

  private pickUserPublic(user: any) {
    if (!user) {
      return {
        id: '',
        name: 'Пользователь',
        avatar: null,
        role: 'DEVELOPER',
      };
    }
    return {
      id: user.id,
      name: user.name,
      avatar: user.avatar ?? null,
      role: user.role ?? 'DEVELOPER',
    };
  }

  private formatMessage(message: any): DirectMessageResponseDto {
    return {
      id: message.id,
      type: message.type,
      text: message.text ?? null,
      imageUrl: message.imageUrl ?? null,
      fileUrl: message.fileUrl ?? null,
      fileName: message.fileName ?? null,
      fileSize: message.fileSize ?? null,
      fileMimeType: message.fileMimeType ?? null,
      senderId: message.senderId,
      receiverId: message.receiverId,
      projectId: message.projectId ?? null,
      isRead: Boolean(message.isRead),
      readAt: message.readAt ?? null,
      createdAt: message.createdAt,
      updatedAt: message.updatedAt,
      sender: this.pickUserPublic(message.sender),
      receiver: message.receiver
        ? this.pickUserPublic(message.receiver)
        : undefined,
      replyTo: message.replyTo
        ? {
            id: message.replyTo.id,
            text: message.replyTo.text ?? null,
            type: message.replyTo.type,
            senderName:
              message.replyTo.sender?.name || 'Пользователь',
          }
        : null,
    };
  }

  // ============================================
  // СПИСОК ЛИЧНЫХ ДИАЛОГОВ
  // ============================================
  async getConversations(userId: string): Promise<DirectConversationDto[]> {
    const messages = await this.prisma.directMessage.findMany({
      where: {
        OR: [{ senderId: userId }, { receiverId: userId }],
      },
      orderBy: { createdAt: 'desc' },
      include: {
        sender: { select: { id: true, name: true, avatar: true, role: true } },
        receiver: { select: { id: true, name: true, avatar: true, role: true } },
      },
    });

    const conversationMap = new Map<string, DirectConversationDto>();

    for (const msg of messages) {
      const peerId = msg.senderId === userId ? msg.receiverId : msg.senderId;
      const peerUser = msg.senderId === userId ? msg.receiver : msg.sender;

      if (!conversationMap.has(peerId)) {
        const senderName =
          msg.senderId === userId ? 'Вы' : msg.sender?.name || 'Участник';
        const previewText = msg.text
          ? `${senderName}: ${msg.text.substring(0, 50)}`
          : msg.type === 'IMAGE'
            ? `${senderName}: [Изображение]`
            : `${senderName}: [Файл]`;

        conversationMap.set(peerId, {
          peer: {
            ...this.pickUserPublic(peerUser ?? { id: peerId }),
            isOnline: this.chatSse.isUserOnline(peerId),
          },
          lastMessage: previewText,
          lastMessageTime: msg.createdAt
            ? new Date(msg.createdAt).toISOString()
            : null,
          unreadCount: 0,
        });
      }

      if (msg.receiverId === userId && !msg.isRead) {
        const conv = conversationMap.get(peerId)!;
        conv.unreadCount += 1;
      }
    }

    return Array.from(conversationMap.values());
  }

  // ============================================
  // ОТПРАВИТЬ ЛИЧНОЕ СООБЩЕНИЕ
  // ============================================
  async sendMessage(
    senderId: string,
    receiverId: string,
    text: string | null,
    image: Express.Multer.File | null,
    file: Express.Multer.File | null,
    projectId?: string,
    replyToId?: string,
  ): Promise<DirectMessageResponseDto> {
    if (!receiverId || receiverId === senderId) {
      throw new BadRequestException(
        'Укажите корректного получателя сообщения',
      );
    }

    const receiver = await this.prisma.user.findUnique({
      where: { id: receiverId },
      select: { id: true, name: true, avatar: true, role: true },
    });
    if (!receiver) {
      throw new NotFoundException('Получатель не найден');
    }

    if (projectId) {
      const [senderMember, receiverMember] = await Promise.all([
        this.prisma.projectParticipant.findUnique({
          where: { projectId_userId: { projectId, userId: senderId } },
        }),
        this.prisma.projectParticipant.findUnique({
          where: { projectId_userId: { projectId, userId: receiverId } },
        }),
      ]);

      if (!senderMember || !receiverMember) {
        throw new ForbiddenException(
          'Личные сообщения в контексте проекта доступны только его участникам',
        );
      }
    }

    if (image && file) {
      throw new BadRequestException(
        'Нельзя прикрепить одновременно изображение и файл',
      );
    }

    const trimmedText = text?.trim() || null;
    if (!trimmedText && !image && !file) {
      throw new BadRequestException(
        'Сообщение должно содержать текст, изображение или файл',
      );
    }

    if (file) {
      if (!ALLOWED_FILE_MIME_TYPES.includes(file.mimetype)) {
        throw new BadRequestException(
          'Разрешены только PDF, DOCX, XLSX, TXT и ZIP файлы',
        );
      }
      if (file.size > MAX_CHAT_FILE_SIZE) {
        throw new BadRequestException('Файл не должен превышать 5 МБ');
      }
    }

    if (replyToId) {
      const original = await this.prisma.directMessage.findUnique({
        where: { id: replyToId },
        select: { senderId: true, receiverId: true },
      });
      if (!original) {
        throw new NotFoundException(
          'Сообщение, на которое вы отвечаете, не найдено',
        );
      }
      const isSameDialog =
        (original.senderId === senderId && original.receiverId === receiverId) ||
        (original.senderId === receiverId && original.receiverId === senderId);
      if (!isSameDialog) {
        throw new BadRequestException('Сообщение принадлежит другому диалогу');
      }
    }

    const roomFolder = `dm_${[senderId, receiverId].sort().join('_')}`;

    let imageUrl: string | null = null;
    let imagePublicId: string | null = null;
    let fileUrl: string | null = null;
    let filePublicId: string | null = null;
    let fileName: string | null = null;
    let fileSize: number | null = null;
    let fileMimeType: string | null = null;
    let type: ProjectMessageType = 'TEXT';

    if (image) {
      const uploadResult = await this.cloudinaryService.uploadChatImage(
        image,
        roomFolder,
      );
      imageUrl = uploadResult.url;
      imagePublicId = uploadResult.publicId;
      type = 'IMAGE';
    }

    if (file) {
      const uploaded = await this.cloudinaryService.uploadChatFile(
        file,
        roomFolder,
      );
      fileUrl = uploaded.url;
      filePublicId = uploaded.publicId;
      fileName = file.originalname;
      fileSize = file.size;
      fileMimeType = file.mimetype;
      type = 'FILE';
    }

    const message = await this.prisma.directMessage.create({
      data: {
        senderId,
        receiverId,
        projectId: projectId ?? null,
        text: trimmedText,
        type,
        imageUrl,
        imagePublicId,
        fileUrl,
        filePublicId,
        fileName,
        fileSize,
        fileMimeType,
        replyToId: replyToId ?? null,
        isRead: false,
      },
      include: {
        sender: { select: { id: true, name: true, avatar: true, role: true } },
        receiver: { select: { id: true, name: true, avatar: true, role: true } },
        replyTo: {
          select: {
            id: true,
            text: true,
            type: true,
            sender: { select: { name: true } },
          },
        },
      },
    });

    const response = this.formatMessage(message);

    // Отправляем в личные SSE-потоки обоих участников (отправителя и получателя),
    // чтобы диалог обновлялся в реальном времени на всех открытых вкладках
    this.chatSse.sendToUsers([senderId, receiverId], {
      type: 'new_direct_message',
      message: response,
    });

    return response;
  }

  // ============================================
  // ИСТОРИЯ ЛИЧНЫХ СООБЩЕНИЙ С УЧАСТНИКОМ
  // ============================================
  async chatHistory(
    userId: string,
    peerId: string,
    limit: number = 50,
    cursor?: string,
  ): Promise<DirectMessageHistoryDto> {
    if (!peerId || peerId === userId) {
      throw new BadRequestException('Укажите корректного собеседника');
    }

    const where: any = {
      OR: [
        { senderId: userId, receiverId: peerId },
        { senderId: peerId, receiverId: userId },
      ],
    };

    if (cursor) {
      where.id = { lt: cursor };
    }

    const messages = await this.prisma.directMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        sender: { select: { id: true, name: true, avatar: true, role: true } },
        receiver: { select: { id: true, name: true, avatar: true, role: true } },
        replyTo: {
          select: {
            id: true,
            text: true,
            type: true,
            sender: { select: { name: true } },
          },
        },
      },
    });

    const formatted = messages.map((m) => this.formatMessage(m));

    return {
      messages: formatted.reverse(),
      nextCursor:
        messages.length === limit
          ? messages[messages.length - 1]?.id
          : undefined,
    };
  }

  // ============================================
  // ОБНОВИТЬ ЛИЧНОЕ СООБЩЕНИЕ
  // ============================================
  async updateMessage(
    messageId: string,
    userId: string,
    content: string,
  ): Promise<DirectMessageResponseDto> {
    if (!content?.trim()) {
      throw new BadRequestException('Сообщение не может быть пустым');
    }

    if (content.length > 2000) {
      throw new BadRequestException(
        'Сообщение не должно превышать 2000 символов',
      );
    }

    const message = await this.prisma.directMessage.findUnique({
      where: { id: messageId },
    });

    if (!message) {
      throw new NotFoundException('Сообщение не найдено');
    }

    if (message.senderId !== userId) {
      throw new ForbiddenException(
        'Вы можете редактировать только свои сообщения',
      );
    }

    const updated = await this.prisma.directMessage.update({
      where: { id: messageId },
      data: {
        text: content.trim(),
        updatedAt: new Date(),
      },
      include: {
        sender: { select: { id: true, name: true, avatar: true, role: true } },
        receiver: { select: { id: true, name: true, avatar: true, role: true } },
      },
    });

    const response = this.formatMessage(updated);

    this.chatSse.sendToUsers([message.senderId, message.receiverId], {
      type: 'direct_message_updated',
      message: response,
    });

    return response;
  }

  // ============================================
  // УДАЛИТЬ ЛИЧНОЕ СООБЩЕНИЕ
  // ============================================
  async deleteMessage(messageId: string, userId: string, userRole: string) {
    const message = await this.prisma.directMessage.findUnique({
      where: { id: messageId },
    });
    if (!message) {
      throw new NotFoundException('Сообщение не найдено');
    }

    const isAuthor = message.senderId === userId;
    const isAdmin = userRole === 'ADMIN';

    if (!isAuthor && !isAdmin) {
      throw new ForbiddenException('Нет прав на удаление');
    }

    if (message.type === 'IMAGE' && message.imagePublicId) {
      await this.cloudinaryService.deleteImage(message.imagePublicId);
    }
    if (message.type === 'FILE' && message.filePublicId) {
      await this.cloudinaryService.deleteRawFile(message.filePublicId);
    }

    await this.prisma.directMessage.delete({ where: { id: messageId } });

    this.chatSse.sendToUsers([message.senderId, message.receiverId], {
      type: 'direct_message_deleted',
      messageId,
      senderId: message.senderId,
      receiverId: message.receiverId,
    });

    return { success: true, messageId };
  }

  // ============================================
  // ПОМЕТИТЬ СООБЩЕНИЯ КАК ПРОЧИТАННЫЕ
  // ============================================
  async markAsRead(userId: string, peerId: string) {
    const readAt = new Date();
    const result = await this.prisma.directMessage.updateMany({
      where: {
        senderId: peerId,
        receiverId: userId,
        isRead: false,
      },
      data: {
        isRead: true,
        readAt,
      },
    });

    if (result.count > 0) {
      this.chatSse.sendToUsers([userId, peerId], {
        type: 'direct_messages_read',
        readerId: userId,
        peerId,
        readAt: readAt.toISOString(),
      });
    }

    return { success: true, count: result.count };
  }

  // ============================================
  // КОЛИЧЕСТВО НЕПРОЧИТАННЫХ ЛИЧНЫХ СООБЩЕНИЙ
  // ============================================
  async getUnreadCount(userId: string): Promise<{
    total: number;
    bySender: Record<string, number>;
  }> {
    const unread = await this.prisma.directMessage.findMany({
      where: {
        receiverId: userId,
        isRead: false,
      },
      select: { senderId: true },
    });

    const bySender: Record<string, number> = {};
    for (const msg of unread) {
      bySender[msg.senderId] = (bySender[msg.senderId] || 0) + 1;
    }

    return {
      total: unread.length,
      bySender,
    };
  }
}
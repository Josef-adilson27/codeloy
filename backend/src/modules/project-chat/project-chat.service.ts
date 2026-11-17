import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MessageResponseDto } from './dto/message-response.dto';
import { SendMessageDto } from './dto/send-message.dto';
import { UserJwtType } from '../auth/user.types.ts/user.types';
import { ProjectMessage, ProjectMessageType } from '@prisma/client';
import { ProjectWithChatDto } from './dto/get-projects-wth-chats.dto';
import { MessageHistoryDto } from './dto/message-history.dto';
import { ChatSseService } from '../sse/chat-sse.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { text } from 'stream/consumers';
import {
  ALLOWED_FILE_MIME_TYPES,
  MAX_CHAT_FILE_SIZE,
} from '../cloudinary/chat-file.constants';

@Injectable()
export class ProjectChatService {
  constructor(
    private prisma: PrismaService,
    private chatSse: ChatSseService,
    private cloudinaryService: CloudinaryService,
  ) {}

  async getProjectsWithChats(userId: string): Promise<ProjectWithChatDto[]> {
    const participants = await this.prisma.projectParticipant.findMany({
      where: { userId },
      include: {
        project: {
          include: {
            _count: { select: { participants: true } },
          },
        },
      },
    });

    const result: ProjectWithChatDto[] = [];

    for (const p of participants) {
      const project = p.project;
      const lastMessage = await this.prisma.projectMessage.findFirst({
        where: { projectId: project.id },
        orderBy: { createdAt: 'desc' },
        include: { author: { select: { name: true } } },
      });

      result.push({
        id: project.id,
        name: project.name,
        description: project.description,
        status: project.status,
        participantsCount: project._count.participants,
        maxParticipants: project.maxTeamCount,
        chat: {
          lastMessage: lastMessage
            ? `${lastMessage.author.name}: ${(lastMessage.text ?? '').substring(0, 50)}`
            : null,
          lastMessageTime: lastMessage?.createdAt.toISOString() || null,
        },
      });
    }

    return result;
  }

  // ============================================
  // ОТПРАВИТЬ СООБЩЕНИЕ
  // ============================================
async sendMessage(
  projectId: string,
  userId: string,
  text: string | null,
  image: Express.Multer.File | null,
  file: Express.Multer.File | null,
  replyToId?: string,
): Promise<MessageResponseDto> {
  const participant = await this.prisma.projectParticipant.findUnique({
    where: { projectId_userId: { projectId, userId } },
    include: { user: true },
  });
  if (!participant) throw new ForbiddenException('Вы не участник проекта');

  const project = await this.prisma.project.findUnique({
    where: { id: projectId },
    select: { status: true },
  });
  if (!project) throw new NotFoundException('Проект не найден');
  if (project.status !== 'ACTIVE') {
    throw new ForbiddenException('Проект не активен');
  }

  if (image && file) {
    throw new BadRequestException('Нельзя прикрепить одновременно изображение и файл');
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
    const original = await this.prisma.projectMessage.findUnique({
      where: { id: replyToId },
      select: { projectId: true },
    });
    if (!original) {
      throw new NotFoundException('Сообщение, на которое вы отвечаете, не найдено');
    }
    if (original.projectId !== projectId) {
      throw new BadRequestException('Сообщение принадлежит другому проекту');
    }
  }

  let imageUrl: string | null = null;
  let imagePublicId: string | null = null;


  let fileUrl: string | null = null;
  let filePublicId: string | null = null;
  let fileName: string | null = null;
  let fileSize: number | null = null;
  let fileMimeType: string | null = null;

  let type: ProjectMessageType = 'TEXT';

  if (image) {
    const uploadResult = await this.cloudinaryService.uploadChatImage(image, projectId);
    imageUrl = uploadResult.url;
    imagePublicId = uploadResult.publicId;

    type = 'IMAGE';
  }

  if (file) {
    const uploaded = await this.cloudinaryService.uploadChatFile(file, projectId);
    fileUrl = uploaded.url;
    filePublicId = uploaded.publicId;
    fileName = file.originalname;
    fileSize = file.size;
    fileMimeType = file.mimetype;
    type = 'FILE';
  }

  const message = await this.prisma.projectMessage.create({
    data: {
      projectId,
      authorId: userId,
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
    },
    include: {
      author: { select: { id: true, name: true, avatar: true, role: true } },
      replyTo: {
        select: {
          id: true,
          text: true,
          type: true,
          author: { select: { name: true } },
        },
      },
    },
  });

  const response: MessageResponseDto = {
    id: message.id,
    type: message.type,
    text: message.text,
    imageUrl: message.imageUrl,
    fileUrl: message.fileUrl,
    fileName: message.fileName,
    fileSize: message.fileSize,
    fileMimeType: message.fileMimeType,
    projectId: message.projectId,
    authorId: message.authorId,
    createdAt: message.createdAt,
    updatedAt: message.updatedAt,
    author: message.author,
    replyTo: message.replyTo
      ? {
          id: message.replyTo.id,
          text: message.replyTo.text,
          type: message.replyTo.type,
          authorName: message.replyTo.author.name,
        }
      : null,
    // imagePublicId/filePublicId намеренно не попадают в ответ
  };

  this.chatSse.broadcastToRoom(projectId, { type: 'new_message', message: response });

  return response;
}

  // ============================================
  // ПОЛУЧИТЬ ИСТОРИЮ СООБЩЕНИЙ
  // ============================================
  async chatHistory(
    projectId: string,
    userId: string,
    limit: number = 50,
    cursor?: string,
  ): Promise<MessageHistoryDto> {
    // ============================================
    // 1. ПРОВЕРКА УЧАСТИЯ
    // ============================================
    const participant = await this.prisma.projectParticipant.findUnique({
      where: { projectId_userId: { projectId, userId } },
    });
    if (!participant) throw new ForbiddenException('Вы не участник проекта');

    // ============================================
    // 2. ЗАПРОС К БД
    // ============================================
    const where: any = { projectId };
    if (cursor) where.id = { lt: cursor };

    const messages = await this.prisma.projectMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
        // 👇 Включаем реакции
        messageReaction: {
          select: {
            emoji: true,
            userId: true,
          },
        },
      },
    });

    // ============================================
    // 3. ФОРМИРУЕМ ОТВЕТ
    // ============================================
    const formatted = messages.map((m) => {
      // 👇 Группируем реакции по эмодзи
      const reactionsMap = new Map<
        string,
        { count: number; reactedByMe: boolean }
      >();

      for (const reaction of m.messageReaction) {
        const existing = reactionsMap.get(reaction.emoji);

        if (existing) {
          existing.count += 1;
          if (reaction.userId === userId) {
            existing.reactedByMe = true;
          }
        } else {
          reactionsMap.set(reaction.emoji, {
            count: 1,
            reactedByMe: reaction.userId === userId,
          });
        }
      }

      const reactions = Array.from(reactionsMap.entries()).map(
        ([emoji, data]) => ({
          emoji,
          count: data.count,
          reactedByMe: data.reactedByMe,
        }),
      );

      return {
        id: m.id,
        type: m.type,
        text: m.text,
        imageUrl: m.imageUrl,
        imagePublicId: m.imagePublicId,
        fileUrl: m.fileUrl,
        fileName: m.fileName,
        fileSize: m.fileSize,
        fileMimeType: m.fileMimeType,
        projectId: m.projectId,
        authorId: m.authorId,
        createdAt: m.createdAt,
        updatedAt: m.updatedAt,
        author: m.author,
        reactions,
      };
    });

    // ============================================
    // 4. ПАГИНАЦИЯ
    // ============================================
    return {
      messages: formatted.reverse(), // Разворачиваем, чтобы старые были сверху
      nextCursor:
        messages.length === limit
          ? messages[messages.length - 1]?.id
          : undefined,
    };
  }

  // ============================================
  // УДАЛИТЬ СООБЩЕНИЕ
  // ============================================
  async deleteMessage(messageId: string, userId: string, userRole: string) {
    const message = await this.prisma.projectMessage.findUnique({
      where: { id: messageId },
      include: { project: true },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    const isAuthor = message.authorId === userId;
    const isTeamlead = message.project.teamleadId === userId;
    const isAdmin = userRole === 'ADMIN';

    if (!isAuthor && !isTeamlead && !isAdmin) {
      throw new ForbiddenException('Нет прав на удаление');
    }

    // Работает для обоих типов: если сообщение текстовое — imagePublicId
    // просто null, и шаг удаления из Cloudinary безопасно пропускается
    if (message.type === 'IMAGE' && message.imagePublicId) {
      await this.cloudinaryService.deleteImage(message.imagePublicId);
    }
  if (message.type === 'FILE' && message.filePublicId) {
    await this.cloudinaryService.deleteRawFile(message.filePublicId);
  }

    await this.prisma.projectMessage.delete({ where: { id: messageId } });
    // replyToId у сообщений-ответов на это сообщение автоматически станет
    // null благодаря onDelete: SetNull в схеме — переписка не разваливается

    this.chatSse.broadcastToRoom(message.projectId, {
      type: 'message_deleted',
      messageId,
    });

    return { success: true, messageId };
  }

  async updatePinnedMessage(
    messageId: string,
    userId: string,
    content: string,
  ): Promise<MessageResponseDto> {
    // ============================================
    // 1. ВАЛИДАЦИЯ
    // ============================================
    if (!content?.trim()) {
      throw new BadRequestException('Сообщение не может быть пустым');
    }

    if (content.length > 2000) {
      throw new BadRequestException(
        'Сообщение не должно превышать 2000 символов',
      );
    }

    // ============================================
    // 2. НАХОДИМ СООБЩЕНИЕ
    // ============================================
    const message = await this.prisma.projectMessage.findUnique({
      where: { id: messageId },
      include: {
        project: {
          select: {
            teamleadId: true,
            status: true,
          },
        },
      },
    });

    if (!message) {
      throw new NotFoundException('Сообщение не найдено');
    }

    // ============================================
    // 3. ПРОВЕРКА ПРАВ
    // ============================================
    // Только автор может редактировать
    if (message.authorId !== userId) {
      throw new ForbiddenException(
        'Вы можете редактировать только свои сообщения',
      );
    }

    // Нельзя редактировать в неактивном проекте
    if (message.project.status !== 'ACTIVE') {
      throw new ForbiddenException('Проект не активен');
    }

    // Нельзя редактировать сообщения старше 24 часов (опционально)
    const hoursSinceCreated =
      (Date.now() - message.createdAt.getTime()) / (1000 * 60 * 60);
    if (hoursSinceCreated > 24) {
      throw new ForbiddenException(
        'Нельзя редактировать сообщения старше 24 часов',
      );
    }

    // ============================================
    // 4. ОБНОВЛЯЕМ
    // ============================================
    const updated = await this.prisma.projectMessage.update({
      where: { id: messageId },
      data: {
        text: content.trim(),
        updatedAt: new Date(),
      },
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    // ============================================
    // 5. ФОРМИРУЕМ ОТВЕТ
    // ============================================
    const response: MessageResponseDto = {
      id: updated.id,
      type: updated.type,
      imageUrl: updated.imageUrl,
      fileSize: updated.fileSize,
      fileName: updated.fileName,
      fileMimeType: updated.fileMimeType,
      fileUrl: updated.fileUrl,
      text: updated.text,
      projectId: updated.projectId,
      authorId: updated.authorId,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
      author: updated.author,
    };

    // ============================================
    // 6. SSE: УВЕДОМЛЯЕМ ВСЕХ ОБ ИЗМЕНЕНИИ
    // ============================================
    this.chatSse.broadcastToRoom(message.projectId, {
      type: 'message_updated',
      message: response,
    });

    return response;
  }

  async sendImageMessage(
    projectId: string,
    userId: string,
    file: Express.Multer.File,
  ): Promise<MessageResponseDto> {
    const participant = await this.prisma.projectParticipant.findUnique({
      where: { projectId_userId: { projectId, userId } },
    });
    if (!participant) throw new ForbiddenException('Вы не участник проекта');

    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { status: true },
    });
    if (!project) throw new NotFoundException('Проект не найден');
    if (project.status !== 'ACTIVE')
      throw new ForbiddenException('Проект не активен');

    const uploaded = await this.cloudinaryService.uploadChatImage(
      file,
      projectId,
    );

    const message = await this.prisma.projectMessage.create({
      data: {
        projectId,
        authorId: userId,
        type: 'IMAGE',
        imageUrl: uploaded.url,
        imagePublicId: uploaded.publicId,
      },
      include: {
        author: { select: { id: true, name: true, avatar: true, role: true } },
      },
    });

    this.chatSse.broadcastToRoom(projectId, {
      type: 'new_message',
      message,
    });

    const response: MessageResponseDto = {
      id: message.id,
      type: message.type,
      text: message.text,
      imageUrl: uploaded.url,
      fileName: message.fileName,
      fileSize: message.fileSize,
      fileUrl: message.fileUrl,
      fileMimeType: message.fileMimeType,
      projectId: message.projectId,
      authorId: message.authorId,
      createdAt: message.createdAt,
      updatedAt: message.updatedAt,
      author: message.author,
    };

    return response;
  }

  async getUnreadCount(
    projectId: string,
    userId: string,
  ): Promise<{ count: number }> {
    return { count: 0 };
  }

  async toggleReaction(
    messageId: string,
    userId: string,
    emoji: string,
  ): Promise<void> {
    const message = await this.prisma.projectMessage.findUnique({
      where: { id: messageId },
      select: { projectId: true },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    const participant = await this.prisma.projectParticipant.findUnique({
      where: { projectId_userId: { projectId: message.projectId, userId } },
    });
    if (!participant) throw new ForbiddenException('Вы не участник проекта');

    const existing = await this.prisma.messageReaction.findUnique({
      where: { messageId_userId_emoji: { messageId, userId, emoji } },
    });

    if (existing) {
      await this.prisma.messageReaction.delete({ where: { id: existing.id } });
    } else {
      await this.prisma.messageReaction.create({
        data: { messageId, userId, emoji },
      });
    }

    // После любого изменения — пересчитываем и рассылаем актуальную сводку
    const allReactions = await this.prisma.messageReaction.findMany({
      where: { messageId },
      select: { emoji: true, userId: true },
    });

    // Группируем по эмодзи, чтобы клиент сам посчитал count/reactedByMe
    // относительно СВОЕГО userId — сервер не может заранее знать, кто
    // именно "я" для каждого получателя рассылки
    const grouped = allReactions.reduce<Record<string, string[]>>((acc, r) => {
      (acc[r.emoji] ??= []).push(r.userId);
      return acc;
    }, {});

    const summary = Object.entries(grouped).map(([emoji, userIds]) => ({
      emoji,
      userIds,
    }));

    this.chatSse.broadcastToRoom(message.projectId, {
      type: 'reaction_updated',
      messageId,
      reactions: summary,
    });
  }


  // ============================================
  // ЗАКРЕПИТЬ СООБЩЕНИЕ
  // ============================================
  async pinMessage(messageId: string, userId: string) {
    const message = await this.prisma.projectMessage.findUnique({
      where: { id: messageId },
      select: {
        id: true,
        projectId: true, 
      },
    });

    if (!message) {
      throw new NotFoundException('Сообщение не найдено');
    }

    //  Проверка прав (опционально)
    await this.checkPinPermission(userId, message.projectId);

    //  Открепляем предыдущее (если есть)
    await this.prisma.projectMessage.updateMany({
      where: {
        projectId: message.projectId, // ✅ projectId, не chatId
        isPinned: true,
      },
      data: { isPinned: false, pinnedAt: null, pinnedBy: null },
    });

    //  Закрепляем новое
    return this.prisma.projectMessage.update({
      where: { id: messageId },
      data: {
        isPinned: true,
        pinnedAt: new Date(),
        pinnedBy: userId,
      },
      include: {
        author: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });
  }

  // ============================================
  // ОТКРЕПИТЬ
  // ============================================
  async unpinMessage(messageId: string, userId: string) {
    const message = await this.prisma.projectMessage.findUnique({
      where: { id: messageId },
      select: {
        id: true,
        projectId: true,
        isPinned: true,
      },
    });

    if (!message) {
      throw new NotFoundException('Сообщение не найдено');
    }

    if (!message.isPinned) {
      throw new BadRequestException('Сообщение не закреплено');
    }

    //  Проверка прав (опционально)
    await this.checkPinPermission(userId, message.projectId);

    return this.prisma.projectMessage.update({
      where: { id: messageId },
      data: { isPinned: false, pinnedAt: null, pinnedBy: null },
    });
  }

  // ============================================
  // ПОЛУЧИТЬ ЗАКРЕПЛЁННОЕ
  // ============================================
  async getPinnedMessage(projectId: string) {
    return this.prisma.projectMessage.findFirst({
      where: {
        projectId,
        isPinned: true,
      },
      include: {
        author: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });
  }

  // ============================================
  // ПРОВЕРКА ПРАВ
  // ============================================
  private async checkPinPermission(userId: string, projectId: string) {
    const participant = await this.prisma.projectParticipant.findUnique({
      where: {
        projectId_userId: { projectId, userId },
      },
      select: { role: true },
    });

    if (!participant) {
      throw new ForbiddenException('Вы не участник проекта');
    }

    // Только тимлид или ментор могут закреплять
    if (participant.role !== 'TEAMLEAD' && participant.role !== 'MENTOR') {
      throw new ForbiddenException(
        'Только тимлид или ментор могут закреплять сообщения',
      );
    }
  }

}

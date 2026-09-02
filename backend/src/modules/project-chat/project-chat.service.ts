import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MessageResponseDto } from './dto/message-response.dto';
import { SendMessageDto } from './dto/send-message.dto';
import { UserJwtType } from '../auth/user.types.ts/user.types';
import { ProjectMessage } from '@prisma/client';
import { ProjectWithChatDto } from './dto/get-projects-wth-chats.dto';
import { MessageHistoryDto } from './dto/message-history.dto';

@Injectable()
export class ProjectChatService {
  // Хранилище SSE-клиентов (в продакшене используй Redis)
  private clients: Map<string, any[]> = new Map();

  constructor(private prisma: PrismaService) {}

  // ============================================
  // SSE: ДОБАВИТЬ КЛИЕНТА В КОМНАТУ
  // ============================================
  addClient(projectId: string, response: any) {
    if (!this.clients.has(projectId)) {
      this.clients.set(projectId, []);
    }
    this.clients.get(projectId)!.push(response);
  }

  // ============================================
  // SSE: УДАЛИТЬ КЛИЕНТА
  // ============================================
  removeClient(projectId: string, response: any) {
    const clients = this.clients.get(projectId);
    if (clients) {
      this.clients.set(
        projectId,
        clients.filter((r) => r !== response),
      );
    }
  }

  // ============================================
  // SSE: ОТПРАВИТЬ СОБЫТИЕ ВСЕМ В КОМНАТЕ
  // ============================================
  broadcastToProject(projectId: string, payload: any) {
    const clients = this.clients.get(projectId) || [];
    const data = `data: ${JSON.stringify(payload)}\n\n`;
    for (const client of clients) {
      try {
        client.write(data);
      } catch {}
    }
  }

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
            ? `${lastMessage.author.name}: ${lastMessage.content.substring(0, 50)}`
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
    content: string,
  ): Promise<MessageResponseDto> {
    // Проверяем участие
    const participant = await this.prisma.projectParticipant.findUnique({
      where: { projectId_userId: { projectId, userId } },
      include: { user: true },
    });
    if (!participant) throw new ForbiddenException('Вы не участник проекта');

    // Проверяем проект
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { status: true },
    });
    if (!project) throw new NotFoundException('Проект не найден');
    if (project.status !== 'ACTIVE')
      throw new ForbiddenException('Проект не активен');

    // Создаем сообщение
    const message = await this.prisma.projectMessage.create({
      data: {
        projectId,
        authorId: userId,
        content: content.trim(),
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
          },
        },
      },
    });

    const response: MessageResponseDto = {
      id: message.id,
      content: message.content,
      projectId: message.projectId,
      authorId: message.authorId,
      createdAt: message.createdAt,
      updatedAt: message.updatedAt,
      author: message.author,
    };

    this.broadcastToProject(projectId, {
      type: 'new_message',
      message: response,
    });

    return response;
  }
  // ============================================
  // ПОЛУЧИТЬ ИСТОРИЮ СООБЩЕНИЙ
  // ============================================

  async getMessages(
    projectId: string,
    userId: string,
    limit: number = 50,
    cursor?: string,
  ): Promise<MessageHistoryDto> {
    // Проверяем участие
    const participant = await this.prisma.projectParticipant.findUnique({
      where: { projectId_userId: { projectId, userId } },
    });
    if (!participant) throw new ForbiddenException('Вы не участник проекта');

    const where: any = { projectId };
    if (cursor) where.id = { lt: cursor };

    const messages = await this.prisma.projectMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
          },
        },
      },
    });

    const formatted = messages.map((m) => ({
      id: m.id,
      content: m.content,
      projectId: m.projectId,
      authorId: m.authorId,
      createdAt: m.createdAt,
      updatedAt: m.updatedAt,
      author: m.author,
    }));

    return {
      messages: formatted.reverse(),
      nextCursor:
        messages.length === limit
          ? messages[messages.length - 1]?.id
          : undefined,
    };
  }

  // ============================================
  // УДАЛИТЬ СООБЩЕНИЕ (только автор или админ)
  // ============================================
  async deleteMessage(messageId: string, userId: string, userRole: string) {
    const message = await this.prisma.projectMessage.findUnique({
      where: { id: messageId },
      include: { project: true  },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    const isAuthor = message.authorId === userId;
    const isTeamlead = message.project.teamleadCreatorId === userId;
    const isAdmin = userRole === 'ADMIN';

    if (!isAuthor && !isTeamlead && !isAdmin) {
      throw new ForbiddenException('Нет прав на удаление');
    }

    await this.prisma.projectMessage.delete({ where: { id: messageId } });

    this.broadcastToProject(message.projectId, {
      type: 'message_deleted',
      messageId,
    });

    return { success: true };
  }
  // ===
  // =========================================
  // ПОЛУЧИТЬ НЕПРОЧИТАННЫЕ (для уведомлений)
  // ============================================
  async getUnreadCount(
    projectId: string,
    userId: string,
  ): Promise<{ count: number }> {
    return new Promise<{ count: number }>((resolve, reject) => {
      resolve({ count: 0 });
    });
  }
}

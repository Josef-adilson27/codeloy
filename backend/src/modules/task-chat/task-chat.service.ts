import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MessageHistoryDto } from './dto/message-history.dto';
import { TaskMessageResponseDto } from './dto/comment-response.dto';

@Injectable()
export class TaskChatService {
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
  // ПОЛУЧИТЬ ИСТОРИЮ СООБЩЕНИЙ
  // ============================================

  async getMessages(
    projectId: string,
    userId: string,
    limit: number = 50,
    cursor?: string,
  ): Promise<MessageHistoryDto | null> {
    return null;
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
}

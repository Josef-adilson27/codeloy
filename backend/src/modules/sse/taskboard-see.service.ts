import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { Response } from 'express';

interface SseClient {
  id: string;
  response: Response;
}

const HEARTBEAT_INTERVAL_MS = 30_000;

@Injectable()
export class TaskboardSseService implements OnModuleDestroy {
  private readonly logger = new Logger(TaskboardSseService.name);
  private rooms: Map<string, SseClient[]> = new Map();
  private heartbeatTimer: NodeJS.Timeout;
  constructor() {
    this.heartbeatTimer = setInterval(() => this.sendHeartbeat(), HEARTBEAT_INTERVAL_MS);
  }

  onModuleDestroy() {
    clearInterval(this.heartbeatTimer);
  }

  // ============================================
  // РЕГИСТРАЦИЯ КЛИЕНТА
  // ============================================
  addClient(projectId: string, clientId: string, response: Response) {
    if (!this.rooms.has(projectId)) {
      this.rooms.set(projectId, []);
    }
    
    this.rooms.get(projectId)!.push({ id: clientId, response });
    this.logger.debug(
      `Client ${clientId} added to ${projectId}. Total: ${this.rooms.get(projectId)!.length}`,
    );
     console.log(this.rooms);
  }
  // ============================================
  // УДАЛЕНИЕ КЛИЕНТА
  // ============================================
  removeClient(projectId: string, clientId: string) {
    const clients = this.rooms.get(projectId);
    if (!clients) return;

    const filtered = clients.filter((c) => c.id !== clientId);

    if (filtered.length === 0) {
      this.rooms.delete(projectId);
    } else {
      this.rooms.set(projectId, filtered);
    }

    this.logger.debug(`Client ${clientId} removed from ${projectId}. Total: ${filtered.length}`);
  }

  // ============================================
  // ОТПРАВКА ОБНОВЛЕНИЯ ДОСКИ
  // ============================================
  broadcastToRoom(roomId: string, payload: unknown) {
    const clients = this.rooms.get(roomId);
    if (!clients || clients.length === 0) return;

    const data = `data: ${JSON.stringify(payload)}\n\n`;
    this.writeToClients(roomId, clients, data);
  }

  // ============================================
  // HEARTBEAT — не даёт прокси/балансировщику считать
  // соединение неактивным и рвать его молча
  // ============================================
  private sendHeartbeat() {
    for (const [projectId, clients] of this.rooms.entries()) {
      if (clients.length === 0) continue;
      this.writeToClients(projectId, clients, `: heartbeat ${Date.now()}\n\n`);
    }
  }

  // ============================================
  // ЗАПИСЬ С АВТОЧИСТКОЙ МЁРТВЫХ СОЕДИНЕНИЙ
  // ============================================
  private writeToClients(projectId: string, clients: SseClient[], data: string) {
    const deadClientIds: string[] = [];

    for (const client of clients) {
      try {
        client.response.write(data);
      } catch {
        // Раньше ошибка просто логировалась, а мёртвый клиент оставался
        // в массиве навсегда — из-за этого второй пользователь переставал
        // получать обновления, пока сервер не перезапускался
        deadClientIds.push(client.id);
      }
    }

    for (const id of deadClientIds) {
      this.removeClient(projectId, id);
    }
  }

  // ============================================
  // ПОЛУЧИТЬ КОЛИЧЕСТВО КЛИЕНТОВ
  // ============================================
  getClientCount(projectId: string): number {
    return this.rooms.get(projectId)?.length ?? 0;
  }
}
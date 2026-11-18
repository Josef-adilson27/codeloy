import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { Response } from 'express';

interface SseClient {
  id: string;
  response: Response;
}

const HEARTBEAT_INTERVAL_MS = 30_000; // держим соединение живым через прокси/балансировщики,
// которые обычно рвут "неактивные" HTTP-соединения через 30-60 секунд

@Injectable()
export class ChatSseService implements OnModuleDestroy {
  private readonly logger = new Logger(ChatSseService.name);
  private rooms: Map<string, SseClient[]> = new Map();
  private userClients: Map<string, SseClient[]> = new Map();
  private heartbeatTimer: NodeJS.Timeout;

  constructor() {
    this.heartbeatTimer = setInterval(
      () => this.sendHeartbeat(),
      HEARTBEAT_INTERVAL_MS,
    );
  }

  // вызывается автоматически, когда приложение останавливается
  // (graceful shutdown: SIGTERM, SIGINT, рестарт при деплое, остановка контейнера и т.д.).
  onModuleDestroy() {
    clearInterval(this.heartbeatTimer);
  }

  // ============================================
  // ГРУППОВЫЕ КОМНАТЫ (ПРОЕКТНЫЙ ЧАТ)
  // ============================================
  addClient(roomId: string, clientId: string, response: Response) {
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, []);
    }
    this.rooms.get(roomId)!.push({ id: clientId, response });
    this.logger.debug(`Клиент ${clientId} подключился к комнате ${roomId}`);
  }

  removeClient(roomId: string, clientId: string) {
    const clients = this.rooms.get(roomId);
    if (!clients) return;

    const filtered = clients.filter((c) => c.id !== clientId);

    if (filtered.length === 0) {
      this.rooms.delete(roomId); // комната опустела — не храним мусор в памяти
    } else {
      this.rooms.set(roomId, filtered);
    }

    this.logger.debug(`Клиент ${clientId} отключился от комнаты ${roomId}`);
  }

  broadcastToRoom(roomId: string, payload: unknown) {
    const clients = this.rooms.get(roomId);
    if (!clients || clients.length === 0) return;

    const data = `data: ${JSON.stringify(payload)}\n\n`;
    this.writeToMap(this.rooms, roomId, clients, data);
  }

  getRoomSize(roomId: string): number {
    return this.rooms.get(roomId)?.length ?? 0;
  }

  // ============================================
  // ЛИЧНЫЕ КАНАЛЫ (ПОЛЬЗОВАТЕЛИ / ДИАЛОГИ)
  // ============================================
  addUserClient(userId: string, clientId: string, response: Response) {
    if (!this.userClients.has(userId)) {
      this.userClients.set(userId, []);
    }
    this.userClients.get(userId)!.push({ id: clientId, response });
    this.logger.debug(
      `Пользователь ${userId} подключил личный SSE-поток (${clientId})`,
    );
  }

  removeUserClient(userId: string, clientId: string) {
    const clients = this.userClients.get(userId);
    if (!clients) return;

    const filtered = clients.filter((c) => c.id !== clientId);

    if (filtered.length === 0) {
      this.userClients.delete(userId);
    } else {
      this.userClients.set(userId, filtered);
    }

    this.logger.debug(
      `Пользователь ${userId} отключил личный SSE-поток (${clientId})`,
    );
  }

  sendToUser(userId: string, payload: unknown) {
    const clients = this.userClients.get(userId);
    if (!clients || clients.length === 0) return;

    const data = `data: ${JSON.stringify(payload)}\n\n`;
    this.writeToMap(this.userClients, userId, clients, data);
  }

  sendToUsers(userIds: string[], payload: unknown) {
    const uniqueUserIds = Array.from(new Set(userIds.filter(Boolean)));
    for (const userId of uniqueUserIds) {
      this.sendToUser(userId, payload);
    }
  }

  isUserOnline(userId: string): boolean {
    return (this.userClients.get(userId)?.length ?? 0) > 0;
  }

  getUserConnectionsCount(userId: string): number {
    return this.userClients.get(userId)?.length ?? 0;
  }

  // ============================================
  // HEARTBEAT — раз в HEARTBEAT_INTERVAL_MS по всем активным каналам
  // ============================================
  private sendHeartbeat() {
    const heartbeatData = `: heartbeat ${Date.now()}\n\n`;

    for (const [roomId, clients] of this.rooms.entries()) {
      if (clients.length === 0) continue;
      this.writeToMap(this.rooms, roomId, clients, heartbeatData);
    }

    for (const [userId, clients] of this.userClients.entries()) {
      if (clients.length === 0) continue;
      this.writeToMap(this.userClients, userId, clients, heartbeatData);
    }
  }

  // ============================================
  // ЗАПИСЬ С АВТОЧИСТКОЙ МЁРТВЫХ СОЕДИНЕНИЙ
  // ============================================
  private writeToMap(
    targetMap: Map<string, SseClient[]>,
    key: string,
    clients: SseClient[],
    data: string,
  ) {
    const deadClientIds: string[] = [];

    for (const client of clients) {
      try {
        client.response.write(data);
      } catch {
        deadClientIds.push(client.id);
      }
    }

    if (deadClientIds.length === 0) return;

    const current = targetMap.get(key);
    if (!current) return;

    const remaining = current.filter((c) => !deadClientIds.includes(c.id));
    if (remaining.length === 0) {
      targetMap.delete(key);
    } else {
      targetMap.set(key, remaining);
    }
  }
}
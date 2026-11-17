import { Injectable, Logger } from '@nestjs/common';
import { Response } from 'express';

interface SseClient {
  id: string;
  response: Response;
}
const HEARTBEAT_INTERVAL_MS = 30_000; // держим соединение живым через прокси/балансировщики,
// которые обычно рвут "неактивные" HTTP-соединения через 30-60 секунд

@Injectable()
export class ChatSseService {
  private readonly logger = new Logger(ChatSseService.name);
  private rooms: Map<string, SseClient[]> = new Map();
  private heartbeatTimer: NodeJS.Timeout;

  constructor() {
    this.heartbeatTimer = setInterval(
      () => this.sendHeartbeat(),
      HEARTBEAT_INTERVAL_MS,
    );
  }

  //вызывается автоматически, когда приложение останавливается
  // (graceful shutdown: SIGTERM, SIGINT, рестарт при деплое, остановка контейнера и т.д.).
  onModuleDestroy() {
    clearInterval(this.heartbeatTimer);
  }

  // ============================================
  // ПОДКЛЮЧИТЬ КЛИЕНТА К КОМНАТЕ
  // ============================================
  addClient(roomId: string, clientId: string, response: Response) {
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, []);
    }
    this.rooms.get(roomId)!.push({ id: clientId, response });
    this.logger.debug(`Клиент ${clientId} подключился к комнате ${roomId}`);
  }

  // ============================================
  // ОТКЛЮЧИТЬ КЛИЕНТА ОТ КОМНАТЫ
  // ============================================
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

  // ============================================
  // РАЗОСЛАТЬ СОБЫТИЕ ВСЕМ В КОМНАТЕ
  // ============================================
  broadcastToRoom(roomId: string, payload: unknown) {
    const clients = this.rooms.get(roomId);
    if (!clients || clients.length === 0) return;

    const data = `data: ${JSON.stringify(payload)}\n\n`;
    this.writeToClients(roomId, clients, data);
  }


  // ============================================
  // HEARTBEAT — раз в HEARTBEAT_INTERVAL_MS по всем активным комнатам
  // ============================================
  private sendHeartbeat() {
    for (const [roomId, clients] of this.rooms.entries()) {
      if (clients.length === 0) continue;

      // Строка, начинающаяся с ":" — это SSE-комментарий: клиент его
      // игнорирует по спецификации, но сам факт передачи байт не даёт
      // прокси/балансировщику посчитать соединение неактивным и закрыть его
      this.writeToClients(roomId, clients, `: heartbeat ${Date.now()}\n\n`);
    }
  }

  // ============================================
  // ЗАПИСЬ С АВТОЧИСТКОЙ МЁРТВЫХ СОЕДИНЕНИЙ
  // ============================================
  private writeToClients(roomId: string, clients: SseClient[], data: string) {
    const deadClientIds: string[] = [];

    for (const client of clients) {
      try {
        client.response.write(data);
      } catch {
        // write() бросает исключение, если сокет уже разорван,
        // а событие 'close' на response ещё не успело долететь —
        // без этой очистки мёртвые клиенты копятся в комнате навсегда
        deadClientIds.push(client.id);
      }
    }

    for (const id of deadClientIds) {
      this.removeClient(roomId, id);
    }
  }
  getRoomSize(roomId: string): number {
    return this.rooms.get(roomId)?.length ?? 0;
  }
}
// redis.service.ts
import { Injectable, OnModuleDestroy, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient } from 'redis';
import { RedisStore } from 'connect-redis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private redisClient: ReturnType<typeof createClient>;

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    await this.connect();
  }

  async onModuleDestroy() {
    await this.disconnect();
  }

  private async connect() {
    this.redisClient = createClient({
      socket: {
        host: this.configService.get('REDIS_HOST', 'localhost'),
        port: this.configService.get('REDIS_PORT', 6379),
        reconnectStrategy: (retries) => {
          const delay = Math.min(retries * 100, 3000);
          this.logger.warn(`Reconnecting in ${delay}ms... (attempt ${retries})`);
          return delay;
        },
      },
      password: this.configService.get('REDIS_PASSWORD'),
      database: this.configService.get('REDIS_DB', 0),
    });

    this.redisClient.on('connect', () => this.logger.log('✅ Redis client connected'));
    this.redisClient.on('ready', () => this.logger.log('✅ Redis client ready'));
    this.redisClient.on('error', (err) => this.logger.error('Redis error:', err));
    this.redisClient.on('end', () => this.logger.warn('Redis connection ended'));

    await this.redisClient.connect();
    this.logger.log('Successfully connected to Redis');
  }

  private async disconnect() {
    if (this.redisClient) {
      await this.redisClient.quit();
      this.logger.log('Redis connection closed');
    }
  }

  getClient() {
    if (!this.redisClient) {
      throw new Error('Redis client not initialized');
    }
    return this.redisClient;
  }

  getStore() {
    return new RedisStore({
      client: this.getClient(),
      prefix: 'sess:',
      ttl: this.configService.get('SESSION_TTL', 86400),
    });
  }
}
                     // src/prisma/prisma.service.ts
import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { PrismaClient } from '@prisma/client'; 

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  
  private readonly logger = new Logger(PrismaService.name);
  private pool: Pool;

  constructor(private configService: ConfigService) {
    const databaseUrl = configService.get<string>('database.url');

    if (!databaseUrl) {
      throw new Error('database.url environment variable is not defined');
    }

    // Создаем пул соединений PostgreSQL [citation:1][citation:6]
    const pool = new Pool({
      connectionString: databaseUrl,
      max: 20,                    // Максимальное количество соединений в пуле
      idleTimeoutMillis: 30000,   // Таймаут простоя соединения
      connectionTimeoutMillis: 2000, // Таймаут подключения
    });

    // Создаем адаптер Prisma для PostgreSQL [citation:4][citation:8]
    const adapter = new PrismaPg(pool);

    // Передаем адаптер в PrismaClient
    super({ adapter });
    
    this.pool = pool;
  }

  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('Successfully connected to the database');
    } catch (error) {
      this.logger.error('Failed to connect to the database', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
    await this.pool.end(); // Закрываем пул соединений [citation:1]
    this.logger.log('Database connection closed');
  }
}
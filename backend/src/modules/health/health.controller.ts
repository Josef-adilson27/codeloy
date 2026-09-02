import { Controller, Get } from '@nestjs/common';

import { HttpCode, HttpStatus } from '@nestjs/common';

class HealthResponse {
  status: string;
  message: string;
  timestamp: string;
  uptime: number;
  environment: string;
}

@Controller('health')
export class HealthController {

  private startTime = Date.now();

  @Get()
  @HttpCode(HttpStatus.OK)
  async check(): Promise<HealthResponse> {
    return {
      status: 'ok',
      message: 'Backend is running',
      timestamp: new Date().toISOString(),
      uptime: Math.floor((Date.now() - this.startTime) / 1000),
      environment: process.env.NODE_ENV || 'development',
    };
  }

  @Get('detailed')
  @HttpCode(HttpStatus.OK)
  async detailedCheck(): Promise<any> {
    const checks = {
      database: await this.checkDatabase(),
      redis: await this.checkRedis(),
      storage: await this.checkStorage(),
    };

    const isHealthy = Object.values(checks).every((check) => check === true);
    const statusCode = isHealthy
      ? HttpStatus.OK
      : HttpStatus.SERVICE_UNAVAILABLE;

    return {
      status: isHealthy ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      uptime: Math.floor((Date.now() - this.startTime) / 1000),
      checks,
    };
  }

  private async checkDatabase(): Promise<boolean> {
    try {
      // Проверка подключения к БД
      // await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch {
      return false;
    }
  }

  private async checkRedis(): Promise<boolean> {
    try {
      // Проверка Redis
      // await this.redis.ping();
      return true;
    } catch {
      return false;
    }
  }

  private async checkStorage(): Promise<boolean> {
    try {
      // Проверка S3/MinIO
      return true;
    } catch {
      return false;
    }
  }
  
}
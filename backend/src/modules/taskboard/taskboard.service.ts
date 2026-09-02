import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SseService } from '../sse/sse.service';

@Injectable()
export class TaskboardService {
  constructor(
    private prisma: PrismaService,
    private sseService: SseService,
  ) {}
}
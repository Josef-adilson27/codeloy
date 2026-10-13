// task-history.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { TaskHistoryQueryDto } from './dto/task-history.dto';

@Injectable()
export class TaskHistoryService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly historyIncludes = {
    user: {
      select: { id: true, name: true, avatar: true, role: true },
    },
  };

  // ============================================
  // 1. ИСТОРИЯ КОНКРЕТНОЙ ЗАДАЧИ (пагинация + фильтры)
  // ============================================
  async getTaskHistory(taskId: string, dto: TaskHistoryQueryDto) {
    const { fieldName, changedBy, page = 1, limit = 50 } = dto;

    // Проверяем, что задача существует
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      select: { id: true },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    const where: Prisma.TaskHistoryWhereInput = { taskId };
    if (fieldName) where.fieldName = fieldName;
    if (changedBy) where.changedBy = changedBy;

    const [total, items] = await this.prisma.$transaction([
      this.prisma.taskHistory.count({ where }),
      this.prisma.taskHistory.findMany({
        where,
        include: this.historyIncludes,
        orderBy: { changedAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // ============================================
  // 2. ПОСЛЕДНИЕ N ИЗМЕНЕНИЙ ПО ПРОЕКТУ (для дашборда)
  // ============================================
  async getRecentByProject(projectId: string, limit = 20) {
    return this.prisma.taskHistory.findMany({
      where: {
        task: { projectId },
      },
      include: {
        user: { select: { id: true, name: true, avatar: true } },
        task: { select: { id: true, title: true, taskNumber: true } },
      },
      orderBy: { changedAt: 'desc' },
      take: limit,
    });
  }

  // ============================================
  // 3. ЗАПИСЬ ИСТОРИИ ИЗМЕНЕНИЙ (вызывается из updateTask)
  // ============================================
  async recordChanges(
    tx: Prisma.TransactionClient,
    taskId: string,
    changedBy: string,
    changes: Array<{
      fieldName: string;
      oldValue: string | null;
      newValue: string | null;
    }>,
  ) {
    if (changes.length === 0) return;

    await tx.taskHistory.createMany({
      data: changes.map((c) => ({
        taskId,
        changedBy,
        fieldName: c.fieldName,
        oldValue: c.oldValue,
        newValue: c.newValue,
      })),
    });
  }
}
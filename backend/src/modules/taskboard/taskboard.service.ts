// taskboard/taskboard.service.ts
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ChatSseService } from '../sse/chat-sse.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { Response } from 'express';
import { TaskboardSseService } from '../sse/taskboard-see.service';
import { Prisma, ProjectParticipant } from '@prisma/client';
import { UserJwtType } from '../auth/user.types.ts/user.types';

@Injectable()
export class TaskboardService {
  constructor(
    private prisma: PrismaService,
    private taskboardSseService: TaskboardSseService,
  ) {}

  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАДАЧИ ПРОЕКТА
  // ============================================
  async getTasks(projectId: string, userId: string) {
    // 1. Проверяем доступ к проекту
    await this.checkProjectAccess(projectId, userId);

    // 2. Получаем задачи
    const tasks = await this.prisma.task.findMany({
      where: { projectId },
      include: {
        assignee: {
          select: {
            id: true,
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
        },
        _count: {
          select: {
            comments: true,
            taskMessages: true,
          },
        },
      },
      orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }],
    });

    return tasks;
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ЗАДАЧИ ПО СТАТУСУ
  // ============================================
  async getTasksByStatus(projectId: string, status: string, userId: string) {
    await this.checkProjectAccess(projectId, userId);

    return this.prisma.task.findMany({
      where: {
        projectId,
        status: status as any,
      },
      include: {
        assignee: {
          select: {
            id: true,
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // ============================================
  // 3. ПОЛУЧИТЬ ОДНУ ЗАДАЧУ
  // ============================================
  async getTask(taskId: string, userId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: {
          include: {
            user: true,
          },
        },
        comments: {
          include: {
            author: true,
          },
          orderBy: { createdAt: 'asc' },
        },
        _count: {
          select: {
            comments: true,
            taskMessages: true,
          },
        },
      },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    await this.checkProjectAccess(task.projectId, userId);

    return task;
  }

  // ============================================
  // 4. СОЗДАТЬ ЗАДАЧУ
  // ============================================
  async createTask(projectId: string, userId: string, dto: CreateTaskDto) {
    // 1. Проверяем доступ и права
    await this.checkProjectAccess(projectId, userId);

    let participant: ProjectParticipant | null = null;

    if (dto.assigneeId) {
      participant = await this.prisma.projectParticipant.findUnique({
        where: {
          projectId_userId: {
            projectId,
            userId: dto.assigneeId,
          },
        },
      });

      if (!participant) {
        throw new BadRequestException('Исполнитель не участвует в проекте');
      }
    }

    // 3. Создаём задачу
    const task = await this.prisma.task.create({
      data: {
        title: dto.title,
        creatorId: userId,
        description: dto.description,
        projectId,
        assigneeId: participant ? participant.id : null,
        status: dto.status,
        priority: dto.priority,
        type: dto.type,
        isOverdue: false,
        area: dto.area,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
      },
      include: {
        assignee: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
      },
    });

    // 4. 📡 Отправляем SSE всем в проекте
    this.taskboardSseService.broadcastToRoom(projectId, {
      type: 'TASK_CREATED',
      task,
    });

    return task;
  }

  async assignTask(
    taskId: string,
    currentUserId: string,
    assigneeUserId: string,
  ) {
    // 1. Загружаем задачу
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    // 2. Проверяем доступ к проекту
    await this.checkProjectAccess(task.projectId, currentUserId);

    // 3. Нельзя назначить исполнителя на завершённую задачу
    if (task.status === 'COMPLETED') {
      throw new BadRequestException(
        'Нельзя назначить исполнителя на завершённую задачу',
      );
    }

    // 4. Ищем участника по userId — на него назначаем задачу
    const assigneeParticipant = await this.prisma.projectParticipant.findUnique(
      {
        where: {
          projectId_userId: {
            projectId: task.projectId,
            userId: assigneeUserId,
          },
        },
        select: {
          id: true,
          status: true,
          role: true,
          userId: true,
          user: {
            select: {
              name: true,
            },
          },
        },
      },
    );

    if (!assigneeParticipant || assigneeParticipant.status !== 'ACTIVE') {
      throw new BadRequestException(
        'Исполнитель не является активным участником проекта',
      );
    }

    // 5. Проверяем право назначать:
    //    - тимлид проекта
    //    - либо сам исполнитель берёт задачу на себя (self-assign)
    const currentParticipant = await this.prisma.projectParticipant.findUnique({
      where: {
        projectId_userId: {
          projectId: task.projectId,
          userId: currentUserId,
        },
      },
      select: { id: true, role: true, status: true },
    });

    if (!currentParticipant || currentParticipant.status !== 'ACTIVE') {
      throw new ForbiddenException('Вы не участник проекта');
    }

    const isTeamlead = currentParticipant.role === 'TEAMLEAD';
    const isSelfAssign = currentUserId === assigneeUserId;

    if (!isTeamlead && !isSelfAssign) {
      throw new ForbiddenException(
        'Только тимлид может назначать исполнителя на задачу',
      );
    }

    // 6. Если уже назначен — не перезаписываем без явного запроса
    if (task.assigneeId === assigneeParticipant.id) {
      throw new BadRequestException('Этот пользователь уже назначен');
    }

    // 7. Атомарный апдейт: назначаем только если поле свободно
    //    или текущий пользователь — тимлид (он может переназначить)
    const updateResult = await this.prisma.task.updateMany({
      where: {
        id: taskId,
        ...(isTeamlead ? {} : { assigneeId: null }), // self-assign только на свободную
      },
      data: { assigneeId: assigneeParticipant.id },
    });

    if (updateResult.count === 0) {
      throw new BadRequestException('Задача уже назначена другому исполнителю');
    }

    // 8. Возвращаем обновлённую задачу с полными данными
    const updated = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
      },
    });

    await this.prisma.taskHistory.create({
      data: {
        taskId: task.id,
        changedBy: currentUserId,
        fieldName: 'assignee',
        oldValue: task.assignee?.user.name,
        newValue: assigneeParticipant.user.name,
      },
    });

    // 9. Broadcast через SSE
    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_UPDATED',
      task: updated,
    });

    return updated;
  }

  async unassignTask(taskId: string, currentUserId: string) {
    // 1. Загружаем задачу
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    // 2. Проверяем доступ к проекту
    await this.checkProjectAccess(task.projectId, currentUserId);

    // 3. Если исполнителя и так нет — нечего снимать
    if (!task.assigneeId) {
      throw new BadRequestException('У задачи нет исполнителя');
    }

    // 4. Нельзя снять исполнителя с завершённой задачи
    if (task.status === 'COMPLETED') {
      throw new BadRequestException(
        'Нельзя снять исполнителя с завершённой задачи',
      );
    }

    // 5. Проверяем право снять:
    //    - сам исполнитель снимает себя
    //    - либо тимлид проекта снимает любого
    const currentParticipant = await this.prisma.projectParticipant.findUnique({
      where: {
        projectId_userId: {
          projectId: task.projectId,
          userId: currentUserId,
        },
      },
      select: { id: true, role: true, status: true, userId: true },
    });

    if (!currentParticipant || currentParticipant.status !== 'ACTIVE') {
      throw new ForbiddenException('Вы не участник проекта');
    }

    const isAssignee = currentParticipant.id === task.assigneeId;
    const isTeamlead = currentParticipant.role === 'TEAMLEAD';

    if (!isAssignee && !isTeamlead) {
      throw new ForbiddenException(
        'Только исполнитель или тимлид может снять задачу',
      );
    }

    // 6. Атомарно обнуляем assigneeId, но только если он всё ещё тот же
    const updateResult = await this.prisma.task.updateMany({
      where: {
        id: taskId,
        assigneeId: task.assigneeId, // защита от race condition
      },
      data: { assigneeId: null },
    });

    if (updateResult.count === 0) {
      throw new BadRequestException(
        'Не удалось снять исполнителя — данные изменились',
      );
    }

    // 7. Возвращаем обновлённую задачу
    const updated = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
      },
    });

    await this.prisma.taskHistory.create({
      data: {
        taskId: task.id,
        changedBy: currentUserId,
        fieldName: 'assignee',
        oldValue: task.assignee?.user.name,
        newValue: null,
      },
    });

    // 8. Broadcast через SSE
    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_UPDATED',
      task: updated,
    });

    // 9. Уведомление тимлиду, если разработчик снял задачу с себя
    if (isAssignee && !isTeamlead) {
      const teamlead = await this.prisma.projectParticipant.findFirst({
        where: { projectId: task.projectId, role: 'TEAMLEAD' },
        select: { userId: true },
      });
    }

    return updated;
  }

  // ============================================
  // 5. ОБНОВИТЬ ЗАДАЧУ
  // ============================================
  async updateTask(taskId: string, userId: string, dto: UpdateTaskDto) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: { select: { id: true, userId: true } },
      },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    await this.checkProjectAccess(task.projectId, userId);

    const updated = await this.prisma.$transaction(async (tx) => {
      // Пишем историю по каждому изменённому полю для сохраненичя в истории (TaskHistory)
      if (dto.title !== undefined && dto.title !== task.title) {
        await this.logTaskChange(
          tx,
          taskId,
          userId,
          'title',
          task.title,
          dto.title,
        );
      }

      if (
        dto.description !== undefined &&
        dto.description !== task.description
      ) {
        await this.logTaskChange(
          tx,
          taskId,
          userId,
          'description',
          task.description,
          dto.description,
        );
      }

      if (dto.status !== undefined && dto.status !== task.status) {
        await this.logTaskChange(
          tx,
          taskId,
          userId,
          'status',
          task.status,
          dto.status,
        );
      }

      if (dto.priority !== undefined && dto.priority !== task.priority) {
        await this.logTaskChange(
          tx,
          taskId,
          userId,
          'priority',
          task.priority,
          dto.priority,
        );
      }

      if (dto.area !== undefined && dto.area !== task.area) {
        await this.logTaskChange(
          tx,
          taskId,
          userId,
          'area',
          task.area,
          dto.area,
        );
      }

      if (dto.type !== undefined && dto.type !== task.type) {
        await this.logTaskChange(
          tx,
          taskId,
          userId,
          'type',
          task.type,
          dto.type,
        );
      }

      if (dto.dueDate !== undefined) {
        const oldDue = task.dueDate?.toISOString() ?? null;
        const newDue = dto.dueDate ? new Date(dto.dueDate).toISOString() : null;
        if (oldDue !== newDue) {
          await this.logTaskChange(
            tx,
            taskId,
            userId,
            'dueDate',
            oldDue,
            newDue,
          );
        }
      }

      // Обновляем задачу
      return tx.task.update({
        where: { id: taskId },
        data: {
          ...(dto.title !== undefined && { title: dto.title }),
          ...(dto.description !== undefined && {
            description: dto.description,
          }),
          ...(dto.status !== undefined && { status: dto.status }),
          ...(dto.priority !== undefined && { priority: dto.priority }),
          ...(dto.area !== undefined && { area: dto.area }),
          ...(dto.type !== undefined && { type: dto.type }),
          ...(dto.dueDate !== undefined && {
            dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
          }),
        },
        include: {
          assignee: {
            include: {
              user: { select: { id: true, name: true, avatar: true } },
            },
          },
        },
      });
    });

    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_UPDATED',
      task: updated,
    });

    return updated;
  }

  // ============================================
  // 6. ИЗМЕНИТЬ СТАТУС (главное действие!)
  // ============================================
  async updateTaskStatus(
    taskId: string,
    userId: string,
    dto: UpdateTaskStatusDto,
  ) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: { project: true },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    await this.checkProjectAccess(task.projectId, userId);

    // Проверяем, что статус изменился
    if (task.status === dto.status) {
      throw new BadRequestException('Статус уже установлен');
    }

    // Обновляем
    const updated = await this.prisma.task.update({
      where: { id: taskId },
      data: {
        status: dto.status as any,
        ...(dto.status === 'COMPLETED' && { completedAt: new Date() }),
        ...(dto.status !== 'COMPLETED' && { completedAt: null }),
      },
      include: {
        assignee: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
      },
    });

    // Создаём запись в истории
    await this.prisma.taskHistory.create({
      data: {
        taskId: task.id,
        changedBy: userId,
        fieldName: 'status',
        oldValue: task.status,
        newValue: dto.status,
      },
    });

    // 📡 SSE
    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_STATUS_CHANGED',
      task: updated,
      oldStatus: task.status,
      newStatus: dto.status,
      changedBy: userId,
    });

    return updated;
  }

  // ============================================
  // 7. УДАЛИТЬ ЗАДАЧУ
  // ============================================
  async deleteTask(taskId: string, user: UserJwtType) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    if (task.creatorId !== user.id && user.role !== 'TEAMLEAD') {
      throw new ForbiddenException(
        'Только тимлид или создаетель может удалить задачу',
      );
    }

    await this.checkProjectAccess(task.projectId, user.id);

    await this.prisma.task.delete({
      where: { id: taskId },
    });

    // 📡 SSE
    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_DELETED',
      taskId,
    });

    return { success: true };
  }

  // ============================================
  // 8. SSE: ПОТОК ОБНОВЛЕНИЙ
  // ============================================
  async streamTaskBoard(
    projectId: string,
    userId: string,
    response: Response,
    req: any,
  ) {
    await this.checkProjectAccess(projectId, userId);

    response.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': 'http://localhost:3000',
    });

    const clientId = `${userId}-${Date.now()}`; // добавлено
    this.taskboardSseService.addClient(projectId, clientId, response); // изменена сигнатура

    const tasks = await this.getTasks(projectId, userId);
    response.write(`data: ${JSON.stringify({ type: 'INITIAL', tasks })}\n\n`);

    req.on('close', () => {
      this.taskboardSseService.removeClient(projectId, clientId); // изменена сигнатура
      response.end();
    });
  }

  // ============================================
  // 9. СТАТИСТИКА
  // ============================================
  async getStats(projectId: string, userId: string) {
    await this.checkProjectAccess(projectId, userId);

    const [tasks, overdue] = await Promise.all([
      this.prisma.task.groupBy({
        by: ['status'],
        where: { projectId },
        _count: true,
      }),
      this.prisma.task.count({
        where: {
          projectId,
          dueDate: { lt: new Date() },
          status: { notIn: ['COMPLETED'] },
        },
      }),
    ]);

    const stats = {
      total: 0,
      backlog: 0,
      todo: 0,
      inProgress: 0,
      review: 0,
      completed: 0,
      overdue,
    };

    tasks.forEach((t) => {
      stats.total += t._count;
      const key = t.status.toLowerCase().replace('_', '');
      if (key in stats) stats[key] += t._count;
    });

    return stats;
  }

  async getTasksHistory(
    projectId: string,
    userId: string,
    page = 1,
    limit = 50,
  ) {
    // Проверяем доступ к проекту — тот же паттерн, что и в остальных методах сервиса
    await this.checkProjectAccess(projectId, userId);

    const skip = (page - 1) * limit;

    const where = {
      task: { projectId },
    };

    const [items, total] = await Promise.all([
      this.prisma.taskHistory.findMany({
        where,
        include: {
          user: {
            select: { id: true, name: true, avatar: true, role: true },
          },
          task: {
            select: { id: true, title: true, taskNumber: true },
          },
        },
        orderBy: { changedAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.taskHistory.count({ where }),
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
  // ВСПОМОГАТЕЛЬНЫЕ МЕТОДЫ
  // ============================================
  private async checkProjectAccess(projectId: string, userId: string) {
    const participant = await this.prisma.projectParticipant.findUnique({
      where: {
        projectId_userId: { projectId, userId },
      },
    });

    if (!participant) {
      throw new ForbiddenException('У вас нет доступа к этому проекту');
    }

    return participant;
  }

  private async logTaskChange(
    tx: Prisma.TransactionClient,
    taskId: string,
    changedBy: string,
    fieldName: string,
    oldValue: string | null,
    newValue: string | null,
  ) {
    if (oldValue === newValue) return; // не пишем, если ничего не поменялось

    await tx.taskHistory.create({
      data: {
        taskId,
        changedBy,
        fieldName,
        oldValue: oldValue ?? null,
        newValue: newValue ?? null,
      },
    });
  }
}

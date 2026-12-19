import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { Prisma, ProjectParticipant, TaskStatus } from '@prisma/client';
import type { Request, Response } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { TaskboardSseService } from '../sse/taskboard-see.service';
import { NotificationsService } from '../notifications/notification.service';
import {
  NotificationCategory,
  NotificationPriority,
  typeOfNotification,
} from '../notifications/dto/create-notification.dto';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { CreateRetroItemDto, UpdateRetroItemDto } from './dto/retrospective.dto';
import type { UserJwtType } from '../auth/user.types.ts/user.types';

const SAFE_USER_SELECT = {
  id: true,
  name: true,
  avatar: true,
} as const;

const TASK_ASSIGNEE_PARTICIPANT_SELECT = {
  id: true,
  user: {
    select: SAFE_USER_SELECT,
  },
} as const;

const TASK_ASSIGNEES_INCLUDE = {
  select: {
    id: true,
    assignedAt: true,
    participant: {
      select: TASK_ASSIGNEE_PARTICIPANT_SELECT,
    },
  },
  orderBy: { assignedAt: 'asc' as const },
};

const TASK_LIST_INCLUDE = {
  assignee: {
    select: TASK_ASSIGNEE_PARTICIPANT_SELECT,
  },
  assignees: TASK_ASSIGNEES_INCLUDE,
  _count: {
    select: { comments: true },
  },
} as const;

type TaskStatsKey =
  | 'backlog'
  | 'todo'
  | 'inProgress'
  | 'review'
  | 'completed'
  | 'deferred';

const STATUS_TO_STATS_KEY: Partial<Record<TaskStatus, TaskStatsKey>> = {
  BACKLOG: 'backlog',
  TODO: 'todo',
  IN_PROGRESS: 'inProgress',
  REVIEW: 'review',
  COMPLETED: 'completed',
  DEFERRED: 'deferred',
};

const VALID_TASK_STATUSES = new Set<string>(Object.values(TaskStatus));

@Injectable()
export class TaskboardService {
  private readonly logger = new Logger(TaskboardService.name);

  constructor(
    private prisma: PrismaService,
    private taskboardSseService: TaskboardSseService,
    private notificationsService: NotificationsService,
  ) {}

  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАДАЧИ ПРОЕКТА
  // ============================================
  async getTasks(projectId: string, userId: string) {
    await this.checkProjectAccess(projectId, userId);

    const tasks = await this.prisma.task.findMany({
      where: { projectId },
      include: TASK_LIST_INCLUDE,
      orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }],
    });

    return tasks.map((task) => this.enrichTask(task));
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ЗАДАЧИ ПО СТАТУСУ
  // ============================================
  async getTasksByStatus(projectId: string, status: string, userId: string) {
    await this.checkProjectAccess(projectId, userId);

    if (!VALID_TASK_STATUSES.has(status)) {
      throw new BadRequestException('Некорректный статус задачи');
    }

    const tasks = await this.prisma.task.findMany({
      where: {
        projectId,
        status: status as TaskStatus,
      },
      include: TASK_LIST_INCLUDE,
      orderBy: { createdAt: 'desc' },
    });

    return tasks.map((task) => this.enrichTask(task));
  }

  // ============================================
  // 3. ПОЛУЧИТЬ ОДНУ ЗАДАЧУ
  // ============================================
  async getTask(taskId: string, userId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: {
          select: TASK_ASSIGNEE_PARTICIPANT_SELECT,
        },
        assignees: TASK_ASSIGNEES_INCLUDE,
        comments: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                avatar: true,
                role: true,
              },
            },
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

    return this.enrichTask(task);
  }

  // ============================================
  // 4. СОЗДАТЬ ЗАДАЧУ
  // ============================================
  async createTask(projectId: string, userId: string, dto: CreateTaskDto) {
    await this.checkProjectAccess(projectId, userId);

    let participant: ProjectParticipant | null = null;
    if (dto.assigneeId) {
      participant = await this.prisma.projectParticipant.findUnique({
        where: {
          projectId_userId: { projectId, userId: dto.assigneeId },
        },
      });
      if (!participant || participant.status !== 'ACTIVE') {
        throw new BadRequestException(
          'Исполнитель не является активным участником проекта',
        );
      }
    }

    const status = dto.status ?? TaskStatus.TODO;
    const dueDate = dto.dueDate ? new Date(dto.dueDate) : null;
    const isOverdue = this.computeIsOverdue(dueDate, status);

    const task = await this.prisma.$transaction(async (tx) => {
      const project = await tx.project.update({
        where: { id: projectId },
        data: { lastTaskNumber: { increment: 1 } },
        select: { lastTaskNumber: true },
      });

      const created = await tx.task.create({
        data: {
          taskNumber: project.lastTaskNumber,
          title: dto.title.trim(),
          creatorId: userId,
          description: dto.description,
          projectId,
          assigneeId: participant?.id ?? null,
          status,
          priority: dto.priority,
          ...(dto.difficulty !== undefined && { difficulty: dto.difficulty }),
          isOverdue,
          completedAt: status === TaskStatus.COMPLETED ? new Date() : null,
          area: dto.area,
          dueDate,
          estimatedHours: dto.estimatedHours ?? null,
          technologies: dto.technologies ?? [],
          links: dto.links ?? [],
          ...(participant
            ? {
                assignees: {
                  create: {
                    participantId: participant.id,
                  },
                },
              }
            : {}),
        },
        include: TASK_LIST_INCLUDE,
      });

      await tx.taskHistory.create({
        data: {
          taskId: created.id,
          changedBy: userId,
          fieldName: 'status',
          oldValue: null,
          newValue: status,
        },
      });

      return created;
    });

    const enriched = this.enrichTask(task);

    this.taskboardSseService.broadcastToRoom(projectId, {
      type: 'TASK_CREATED',
      task: enriched,
    });

    if (participant && participant.userId !== userId) {
      await this.safeNotify({
        receiverId: participant.userId,
        senderId: userId,
        type: typeOfNotification.TASK_ASSIGNED,
        category: NotificationCategory.TASK,
        priority: NotificationPriority.MEDIUM,
        projectId,
        message: `Вам назначена новая задача #${enriched.taskNumber}: «${enriched.title}»`,
      });
    }

    return enriched;
  }

  // ============================================
  // НАЗНАЧИТЬ ИСПОЛНИТЕЛЯ (мультивыбор для тимлида)
  // ============================================
  async assignTask(
    taskId: string,
    currentUserId: string,
    assigneeUserId: string,
  ) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: {
          select: {
            id: true,
            user: { select: { id: true, name: true } },
          },
        },
        assignees: {
          select: {
            participantId: true,
            participant: {
              select: {
                id: true,
                user: { select: { id: true, name: true } },
              },
            },
          },
          orderBy: { assignedAt: 'asc' },
        },
      },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    const currentParticipant = await this.checkProjectAccess(
      task.projectId,
      currentUserId,
    );

    if (task.status === TaskStatus.COMPLETED) {
      throw new BadRequestException(
        'Нельзя назначить исполнителя на завершённую задачу',
      );
    }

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
            select: { name: true },
          },
        },
      },
    );

    if (!assigneeParticipant || assigneeParticipant.status !== 'ACTIVE') {
      throw new BadRequestException(
        'Исполнитель не является активным участником проекта',
      );
    }

    const isTeamlead = currentParticipant.role === 'TEAMLEAD';
    const isSelfAssign = currentUserId === assigneeUserId;

    if (!isTeamlead && !isSelfAssign) {
      throw new ForbiddenException(
        'Только тимлид может назначать исполнителей на задачу',
      );
    }

    const existingAssigneeIds = new Set(
      task.assignees.map((entry) => entry.participantId),
    );
    if (task.assigneeId) {
      existingAssigneeIds.add(task.assigneeId);
    }

    if (existingAssigneeIds.has(assigneeParticipant.id)) {
      throw new BadRequestException('Этот пользователь уже назначен');
    }

    const oldNames = this.formatAssigneeNames(task.assignees, task.assignee);

    const updated = await this.prisma.$transaction(async (tx) => {
      if (!isTeamlead) {
        // Разработчик может взять задачу ТОЛЬКО если у неё нет ни одного исполнителя
        const claimResult = await tx.task.updateMany({
          where: {
            id: taskId,
            assigneeId: null,
            assignees: { none: {} },
          },
          data: { assigneeId: assigneeParticipant.id },
        });

        if (claimResult.count === 0) {
          throw new BadRequestException(
            'Задача уже назначена — только тимлид может добавлять нескольких исполнителей',
          );
        }

        await tx.taskAssignee.create({
          data: {
            taskId,
            participantId: assigneeParticipant.id,
          },
        });
      } else {
        // Тимлид может добавлять сколько угодно активных участников
        await tx.taskAssignee.create({
          data: {
            taskId,
            participantId: assigneeParticipant.id,
          },
        });

        if (!task.assigneeId) {
          await tx.task.update({
            where: { id: taskId },
            data: { assigneeId: assigneeParticipant.id },
          });
        }
      }

      const fresh = await tx.task.findUnique({
        where: { id: taskId },
        include: TASK_LIST_INCLUDE,
      });

      if (!fresh) {
        throw new NotFoundException('Задача не найдена');
      }

      const newNames = this.formatAssigneeNames(fresh.assignees, fresh.assignee);
      await tx.taskHistory.create({
        data: {
          taskId: task.id,
          changedBy: currentUserId,
          fieldName: 'assignee',
          oldValue: oldNames,
          newValue: newNames,
        },
      });

      return fresh;
    });

    const enriched = this.enrichTask(updated);

    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_UPDATED',
      task: enriched,
    });

    if (assigneeUserId !== currentUserId) {
      await this.safeNotify({
        receiverId: assigneeUserId,
        senderId: currentUserId,
        type: typeOfNotification.TASK_ASSIGNED,
        category: NotificationCategory.TASK,
        priority: NotificationPriority.MEDIUM,
        projectId: task.projectId,
        message: `Вам назначена задача #${task.taskNumber}: «${task.title}»`,
      });
    }

    return enriched;
  }

  // ============================================
  // СНЯТЬ ИСПОЛНИТЕЛЯ (одного или всех для тимлида)
  // ============================================
  async unassignTask(
    taskId: string,
    currentUserId: string,
    targetAssigneeUserId?: string,
  ) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        assignee: {
          select: {
            id: true,
            user: { select: { id: true, name: true } },
          },
        },
        assignees: {
          select: {
            id: true,
            participantId: true,
            participant: {
              select: {
                id: true,
                user: { select: { id: true, name: true } },
              },
            },
          },
          orderBy: { assignedAt: 'asc' },
        },
      },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    const currentParticipant = await this.checkProjectAccess(
      task.projectId,
      currentUserId,
    );

    const hasAnyAssignee =
      Boolean(task.assigneeId) || task.assignees.length > 0;
    if (!hasAnyAssignee) {
      throw new BadRequestException('У задачи нет исполнителей');
    }

    if (task.status === TaskStatus.COMPLETED) {
      throw new BadRequestException(
        'Нельзя снять исполнителя с завершённой задачи',
      );
    }

    const isTeamlead = currentParticipant.role === 'TEAMLEAD';
    const isCurrentUserAssigned =
      task.assigneeId === currentParticipant.id ||
      task.assignees.some(
        (entry) => entry.participantId === currentParticipant.id,
      );

    if (!isTeamlead) {
      if (!isCurrentUserAssigned) {
        throw new ForbiddenException(
          'Только исполнитель или тимлид может снять задачу',
        );
      }
      if (targetAssigneeUserId && targetAssigneeUserId !== currentUserId) {
        throw new ForbiddenException(
          'Только тимлид может снимать других исполнителей',
        );
      }
    }

    const oldNames = this.formatAssigneeNames(task.assignees, task.assignee);
    const shouldClearAll = isTeamlead && !targetAssigneeUserId;

    let participantIdToRemove: string | null = null;
    if (!shouldClearAll) {
      if (isTeamlead && targetAssigneeUserId) {
        const target = await this.prisma.projectParticipant.findUnique({
          where: {
            projectId_userId: {
              projectId: task.projectId,
              userId: targetAssigneeUserId,
            },
          },
          select: { id: true },
        });
        if (!target) {
          throw new NotFoundException('Исполнитель не найден в проекте');
        }
        participantIdToRemove = target.id;
      } else {
        participantIdToRemove = currentParticipant.id;
      }

      const isTargetAssigned =
        task.assigneeId === participantIdToRemove ||
        task.assignees.some(
          (entry) => entry.participantId === participantIdToRemove,
        );
      if (!isTargetAssigned) {
        throw new BadRequestException('Этот пользователь не назначен на задачу');
      }
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      if (shouldClearAll) {
        await tx.taskAssignee.deleteMany({
          where: { taskId },
        });
        await tx.task.update({
          where: { id: taskId },
          data: { assigneeId: null },
        });
      } else if (participantIdToRemove) {
        await tx.taskAssignee.deleteMany({
          where: { taskId, participantId: participantIdToRemove },
        });

        if (task.assigneeId === participantIdToRemove) {
          const nextAssignee = await tx.taskAssignee.findFirst({
            where: { taskId },
            orderBy: { assignedAt: 'asc' },
            select: { participantId: true },
          });
          await tx.task.update({
            where: { id: taskId },
            data: { assigneeId: nextAssignee?.participantId ?? null },
          });
        }
      }

      const fresh = await tx.task.findUnique({
        where: { id: taskId },
        include: TASK_LIST_INCLUDE,
      });

      if (!fresh) {
        throw new NotFoundException('Задача не найдена');
      }

      const newNames = this.formatAssigneeNames(fresh.assignees, fresh.assignee);
      await tx.taskHistory.create({
        data: {
          taskId: task.id,
          changedBy: currentUserId,
          fieldName: 'assignee',
          oldValue: oldNames,
          newValue: newNames,
        },
      });

      return fresh;
    });

    const enriched = this.enrichTask(updated);

    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_UPDATED',
      task: enriched,
    });

    if (isCurrentUserAssigned && !isTeamlead) {
      const teamleads = await this.prisma.projectParticipant.findMany({
        where: {
          projectId: task.projectId,
          role: 'TEAMLEAD',
          status: 'ACTIVE',
        },
        select: { userId: true },
      });

      const selfEntry = task.assignees.find(
        (entry) => entry.participantId === currentParticipant.id,
      );
      const assigneeName =
        selfEntry?.participant.user.name ??
        task.assignee?.user.name ??
        'Участник';
      await Promise.all(
        teamleads
          .filter((tl) => tl.userId !== currentUserId)
          .map((tl) =>
            this.safeNotify({
              receiverId: tl.userId,
              senderId: currentUserId,
              type: typeOfNotification.TASK_UPDATED,
              category: NotificationCategory.TASK,
              priority: NotificationPriority.MEDIUM,
              projectId: task.projectId,
              message: `${assigneeName} снял(а) себя с задачи #${task.taskNumber}: «${task.title}»`,
            }),
          ),
      );
    }

    return enriched;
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

    const nextStatus = dto.status ?? task.status;
    const nextDueDate =
      dto.dueDate !== undefined
        ? dto.dueDate
          ? new Date(dto.dueDate)
          : null
        : task.dueDate;
    const nextIsOverdue = this.computeIsOverdue(nextDueDate, nextStatus);

    const updated = await this.prisma.$transaction(async (tx) => {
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

      if (dto.difficulty !== undefined && dto.difficulty !== task.difficulty) {
        await this.logTaskChange(
          tx,
          taskId,
          userId,
          'difficulty',
          task.difficulty,
          dto.difficulty,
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

      if (
        dto.estimatedHours !== undefined &&
        dto.estimatedHours !== task.estimatedHours
      ) {
        await this.logTaskChange(
          tx,
          taskId,
          userId,
          'estimatedHours',
          task.estimatedHours !== null ? String(task.estimatedHours) : null,
          dto.estimatedHours !== null ? String(dto.estimatedHours) : null,
        );
      }

      const statusData: Prisma.TaskUpdateInput = {};
      if (dto.status !== undefined && dto.status !== task.status) {
        statusData.status = dto.status;
        statusData.completedAt =
          dto.status === TaskStatus.COMPLETED ? new Date() : null;
      }

      return tx.task.update({
        where: { id: taskId },
        data: {
          ...statusData,
          ...(dto.title !== undefined && { title: dto.title.trim() }),
          ...(dto.description !== undefined && {
            description: dto.description,
          }),
          ...(dto.priority !== undefined && { priority: dto.priority }),
          ...(dto.difficulty !== undefined && { difficulty: dto.difficulty }),
          ...(dto.area !== undefined && { area: dto.area }),
          ...(dto.dueDate !== undefined && {
            dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
          }),
          ...(dto.estimatedHours !== undefined && {
            estimatedHours: dto.estimatedHours,
          }),
          ...(dto.technologies !== undefined && {
            technologies: dto.technologies,
          }),
          ...(dto.links !== undefined && { links: dto.links }),
          isOverdue: nextIsOverdue,
        },
        include: TASK_LIST_INCLUDE,
      });
    });

    const enriched = this.enrichTask(updated);

    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_UPDATED',
      task: enriched,
    });

    if (
      dto.status &&
      dto.status !== task.status &&
      (dto.status === TaskStatus.REVIEW || dto.status === TaskStatus.COMPLETED)
    ) {
      await this.notifyStatusTransition(
        task.projectId,
        userId,
        enriched.taskNumber,
        enriched.title,
        dto.status,
      );
    }

    return enriched;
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
      include: { project: { select: { id: true } } },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    await this.checkProjectAccess(task.projectId, userId);

    const nextStatus = dto.status as TaskStatus;
    if (task.status === nextStatus) {
      throw new BadRequestException('Статус уже установлен');
    }

    const nextIsOverdue = this.computeIsOverdue(task.dueDate, nextStatus);

    const updated = await this.prisma.$transaction(async (tx) => {
      const result = await tx.task.update({
        where: { id: taskId },
        data: {
          status: nextStatus,
          completedAt: nextStatus === TaskStatus.COMPLETED ? new Date() : null,
          isOverdue: nextIsOverdue,
        },
        include: TASK_LIST_INCLUDE,
      });

      await tx.taskHistory.create({
        data: {
          taskId: task.id,
          changedBy: userId,
          fieldName: 'status',
          oldValue: task.status,
          newValue: nextStatus,
        },
      });

      return result;
    });

    const enriched = this.enrichTask(updated);

    this.taskboardSseService.broadcastToRoom(task.projectId, {
      type: 'TASK_STATUS_CHANGED',
      task: enriched,
      oldStatus: task.status,
      newStatus: nextStatus,
      changedBy: userId,
    });

    if (
      nextStatus === TaskStatus.REVIEW ||
      nextStatus === TaskStatus.COMPLETED
    ) {
      await this.notifyStatusTransition(
        task.projectId,
        userId,
        enriched.taskNumber,
        enriched.title,
        nextStatus,
      );
    }

    return enriched;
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

    const participant = await this.checkProjectAccess(task.projectId, user.id);

    if (task.creatorId !== user.id && participant.role !== 'TEAMLEAD') {
      throw new ForbiddenException(
        'Только тимлид проекта или создатель может удалить задачу',
      );
    }

    await this.prisma.task.delete({
      where: { id: taskId },
    });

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
    req: Request,
  ) {
    await this.checkProjectAccess(projectId, userId);

    const requestOrigin = req.headers.origin;
    const allowedOrigins = [
      process.env.FRONTEND_URL,
      process.env.APP_URL,
      'http://localhost:3000',
    ].filter((origin): origin is string => Boolean(origin));

    response.setHeader('Content-Type', 'text/event-stream');
    response.setHeader('Cache-Control', 'no-cache, no-transform');
    response.setHeader('Connection', 'keep-alive');
    response.setHeader('X-Accel-Buffering', 'no');

    if (requestOrigin && allowedOrigins.includes(requestOrigin)) {
      response.setHeader('Access-Control-Allow-Origin', requestOrigin);
      response.setHeader('Access-Control-Allow-Credentials', 'true');
      response.setHeader('Vary', 'Origin');
    }

    response.flushHeaders();

    const clientId = `${userId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.taskboardSseService.addClient(projectId, clientId, response);

    const cleanup = () => {
      this.taskboardSseService.removeClient(projectId, clientId);
      if (!response.writableEnded) {
        response.end();
      }
    };

    req.on('close', cleanup);
    response.on('close', cleanup);

    const tasks = await this.getTasks(projectId, userId);
    if (!response.writableEnded) {
      response.write(
        `data: ${JSON.stringify({ type: 'INITIAL', tasks })}\n\n`,
      );
    }
  }

  // ============================================
  // 9. СТАТИСТИКА
  // ============================================
  async getStats(projectId: string, userId: string) {
    await this.checkProjectAccess(projectId, userId);

    const [groupedByStatus, overdue, unassigned] = await Promise.all([
      this.prisma.task.groupBy({
        by: ['status'],
        where: { projectId },
        _count: true,
      }),
      this.prisma.task.count({
        where: {
          projectId,
          status: { notIn: [TaskStatus.COMPLETED] },
          OR: [{ dueDate: { lt: new Date() } }, { status: TaskStatus.OVERDUE }],
        },
      }),
      this.prisma.task.count({
        where: {
          projectId,
          assigneeId: null,
          assignees: { none: {} },
          status: { notIn: [TaskStatus.COMPLETED] },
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
      deferred: 0,
      overdue,
      unassigned,
    };

    for (const row of groupedByStatus) {
      stats.total += row._count;
      const key = STATUS_TO_STATS_KEY[row.status];
      if (key) {
        stats[key] += row._count;
      }
    }

    return stats;
  }

  // ============================================
  // 10. ИСТОРИЯ ИЗМЕНЕНИЙ
  // ============================================
  async getTasksHistory(
    projectId: string,
    userId: string,
    page = 1,
    limit = 50,
    fieldName?: string,
    search?: string,
  ) {
    await this.checkProjectAccess(projectId, userId);

    const safePage = Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1;
    const safeLimit = Number.isFinite(limit)
      ? Math.min(100, Math.max(1, Math.floor(limit)))
      : 50;
    const skip = (safePage - 1) * safeLimit;

    const where: Prisma.TaskHistoryWhereInput = {
      task: { projectId },
      ...(fieldName && fieldName !== 'ALL' ? { fieldName } : {}),
    };

    const trimmedSearch = search?.trim();
    if (trimmedSearch) {
      const numeric = Number(trimmedSearch.replace(/^#/, ''));
      const orConditions: Prisma.TaskHistoryWhereInput[] = [
        { user: { name: { contains: trimmedSearch, mode: 'insensitive' } } },
        { task: { title: { contains: trimmedSearch, mode: 'insensitive' } } },
      ];
      if (Number.isInteger(numeric) && numeric > 0) {
        orConditions.push({ task: { taskNumber: numeric } });
      }
      where.OR = orConditions;
    }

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
        take: safeLimit,
      }),
      this.prisma.taskHistory.count({ where }),
    ]);

    return {
      items,
      total,
      page: safePage,
      limit: safeLimit,
      totalPages: Math.ceil(total / safeLimit),
    };
  }

  // ============================================
  // 11. РЕТРОСПЕКТИВА КОМАНДЫ ПО НЕДЕЛЯМ
  // ============================================
  async getRetrospective(projectId: string, userId: string, weekStart?: string) {
    await this.checkProjectAccess(projectId, userId);

    const activeWeek = weekStart?.match(/^\d{4}-\d{2}-\d{2}$/)
      ? weekStart
      : this.getCurrentWeekStartIso();

    const [items, weeksAgg] = await Promise.all([
      this.prisma.taskboardRetroItem.findMany({
        where: { projectId, weekStart: activeWeek },
        include: {
          author: {
            select: { id: true, name: true, avatar: true, role: true },
          },
        },
        orderBy: [{ createdAt: 'asc' }],
      }),
      this.prisma.taskboardRetroItem.groupBy({
        by: ['weekStart'],
        where: { projectId },
        _count: true,
        orderBy: { weekStart: 'desc' },
      }),
    ]);

    return {
      weekStart: activeWeek,
      items,
      availableWeeks: weeksAgg.map((entry) => ({
        weekStart: entry.weekStart,
        count: entry._count,
      })),
    };
  }

  async createRetroItem(
    projectId: string,
    userId: string,
    dto: CreateRetroItemDto,
  ) {
    await this.checkProjectAccess(projectId, userId);

    return this.prisma.taskboardRetroItem.create({
      data: {
        projectId,
        authorId: userId,
        weekStart: dto.weekStart,
        category: dto.category,
        content: dto.content,
      },
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });
  }

  async updateRetroItem(
    itemId: string,
    userId: string,
    dto: UpdateRetroItemDto,
  ) {
    const item = await this.prisma.taskboardRetroItem.findUnique({
      where: { id: itemId },
    });

    if (!item) {
      throw new NotFoundException('Запись ретроспективы не найдена');
    }

    const participant = await this.checkProjectAccess(item.projectId, userId);
    const isContentEdit =
      dto.content !== undefined || dto.category !== undefined;

    if (
      isContentEdit &&
      item.authorId !== userId &&
      participant.role !== 'TEAMLEAD'
    ) {
      throw new ForbiddenException(
        'Только автор или тимлид проекта может редактировать эту запись',
      );
    }

    return this.prisma.taskboardRetroItem.update({
      where: { id: itemId },
      data: {
        ...(dto.content !== undefined && { content: dto.content }),
        ...(dto.category !== undefined && { category: dto.category }),
        ...(dto.isResolved !== undefined && { isResolved: dto.isResolved }),
      },
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });
  }

  async deleteRetroItem(itemId: string, userId: string) {
    const item = await this.prisma.taskboardRetroItem.findUnique({
      where: { id: itemId },
    });

    if (!item) {
      throw new NotFoundException('Запись ретроспективы не найдена');
    }

    const participant = await this.checkProjectAccess(item.projectId, userId);
    if (item.authorId !== userId && participant.role !== 'TEAMLEAD') {
      throw new ForbiddenException(
        'Только автор или тимлид проекта может удалить эту запись',
      );
    }

    await this.prisma.taskboardRetroItem.delete({
      where: { id: itemId },
    });

    return { success: true };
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

    if (!participant || participant.status !== 'ACTIVE') {
      throw new ForbiddenException('У вас нет активного доступа к этому проекту');
    }

    return participant;
  }

  private computeIsOverdue(dueDate: Date | null, status: TaskStatus): boolean {
    if (status === TaskStatus.COMPLETED) return false;
    if (status === TaskStatus.OVERDUE) return true;
    return Boolean(dueDate && dueDate.getTime() < Date.now());
  }

  private formatAssigneeNames(
    assignees: Array<{ participant: { user: { name: string } } }>,
    primaryAssignee?: { user: { name: string } } | null,
  ): string | null {
    const names =
      assignees.length > 0
        ? assignees.map((entry) => entry.participant.user.name)
        : primaryAssignee
          ? [primaryAssignee.user.name]
          : [];
    return names.length > 0 ? names.join(', ') : null;
  }

  private enrichTask<
    T extends {
      dueDate: Date | null;
      status: TaskStatus;
      isOverdue: boolean;
      assignee?: {
        id: string;
        user: { id: string; name: string; avatar: string | null };
      } | null;
      assignees?: Array<{
        id: string;
        assignedAt: Date;
        participant: {
          id: string;
          user: { id: string; name: string; avatar: string | null };
        };
      }>;
    },
  >(task: T) {
    const normalizedAssignees =
      task.assignees && task.assignees.length > 0
        ? task.assignees.map((entry) => entry.participant)
        : task.assignee
          ? [task.assignee]
          : [];

    return {
      ...task,
      assignees: normalizedAssignees,
      isOverdue: this.computeIsOverdue(task.dueDate, task.status),
    };
  }

  private getCurrentWeekStartIso(): string {
    const now = new Date();
    const day = now.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    const monday = new Date(now);
    monday.setDate(now.getDate() + diff);
    const y = monday.getFullYear();
    const m = String(monday.getMonth() + 1).padStart(2, '0');
    const d = String(monday.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private async notifyStatusTransition(
    projectId: string,
    actorId: string,
    taskNumber: number,
    title: string,
    status: TaskStatus,
  ) {
    const teamleads = await this.prisma.projectParticipant.findMany({
      where: {
        projectId,
        role: 'TEAMLEAD',
        status: 'ACTIVE',
      },
      select: { userId: true },
    });

    const isReview = status === TaskStatus.REVIEW;
    const message = isReview
      ? `Задача #${taskNumber} «${title}» передана на проверку`
      : `Задача #${taskNumber} «${title}» завершена`;

    await Promise.all(
      teamleads
        .filter((tl) => tl.userId !== actorId)
        .map((tl) =>
          this.safeNotify({
            receiverId: tl.userId,
            senderId: actorId,
            type: isReview
              ? typeOfNotification.TASK_REVIEW_REQUESTED
              : typeOfNotification.TASK_COMPLETED,
            category: NotificationCategory.TASK,
            priority: NotificationPriority.MEDIUM,
            projectId,
            message,
          }),
        ),
    );
  }

  private async safeNotify(payload: {
    receiverId: string;
    senderId: string;
    type: string;
    category: string;
    priority?: string;
    message?: string;
    url?: string;
    projectId?: string;
  }) {
    try {
      await this.notificationsService.create(payload);
    } catch (error) {
      this.logger.warn(
        `Failed to create task notification for ${payload.receiverId}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }

  private async logTaskChange(
    tx: Prisma.TransactionClient,
    taskId: string,
    changedBy: string,
    fieldName: string,
    oldValue: string | null,
    newValue: string | null,
  ) {
    if (oldValue === newValue) return;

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

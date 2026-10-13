import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectVouteDto } from './dto/create-vote.dto';
import { UpdateProjectVouteDto } from './dto/update-vote.dto';
import { PickProjectVouteDto } from './dto/pick-project-dto';
import { NotificationsService } from '../notifications/notification.service';
import { UserJwtType } from '../auth/user.types.ts/user.types';
import { GetVotingProjectsDto } from './dto/get-voting-projects.dto';
import * as cron from 'node-cron';

@Injectable()
export class ProjectVoteService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) {}

  // Отладка: 1 минута
  //  только для отладки
  private readonly SLA_MS = 10 * 1000;
  private cronSchedule = '0* * * * *';

  // Прод: 14 дней
  // private readonly SLA_MS = 14 * 24 * 60 * 60 * 1000;
  // каждый час
  // private cronSchedule =  '0 * * * *

  onModuleInit() {
    cron.schedule(this.cronSchedule, async () => {
      console.log('Проверяем истёкшие SLA...');
      const count = await this.archiveExpiredProjects();
      console.log(`Заархивировано: ${count}`);
    });
  }

  private async archiveExpiredProjects(): Promise<number> {
    const slaDeadline = new Date(Date.now() - this.SLA_MS);

    const result = await this.prisma.votingProject.updateMany({
      where: {
        status: 'OPEN_FOR_TEAMLEAD',
        unassignedSince: { lte: slaDeadline, not: null },
        votes: { lt: 3 },
      },
      data: {
        status: 'ARCHIVED',
        archivedAt: new Date(),
      },
    });

    return result.count;
  }

  private readonly voteIncludes = {
    initiator: {
      select: { id: true, name: true, avatar: true, role: true },
    },
    votesList: {
      select: {
        userId: true,
        votingProjectId: true,
        createdAt: true,
        user: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    },
    comments: {
      select: {
        user: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    },
  };

  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАЯВКИ
  // ============================================

  async getVotingProjects(dto: GetVotingProjectsDto) {
    const {
      page = 1,
      limit = 10,
      status,
      techStack,
      search,
      initiatorId,
      sortBy = 'votes',
      sortOrder = 'desc',
    } = dto;

    // Построение условий фильтрации
    const where: any = {};

    // Поиск по названию и описанию
    if (search && search.trim()) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Фильтр по статусу (может быть массив или одно значение)
    if (status) {
      where.status = status;
    }

    // Фильтр по технологиям
    if (techStack && techStack.length > 0) {
      where.techStack = { hasSome: techStack };
    }

    // Фильтр по инициатору
    if (initiatorId) {
      where.initiatorId = initiatorId;
    }

    // Валидация сортировки (whitelist, защита от инъекций)
    const allowedSortFields = [
      'votes',
      'createdAt',
      'updatedAt',
      'name',
    ] as const;
    const safeSortBy = allowedSortFields.includes(sortBy as any)
      ? sortBy
      : 'votes';
    const safeSortOrder = sortOrder === 'asc' ? 'asc' : 'desc';

    // Считаем общее количество (для пагинации)
    const total = await this.prisma.votingProject.count({ where });

    // Получаем проекты с пагинацией
    const projects = await this.prisma.votingProject.findMany({
      where,
      include: this.voteIncludes,
      orderBy: { [safeSortBy]: safeSortOrder },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      projects,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    };
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ЗАЯВКУ ПО ID
  // ============================================
  async getVoteById(id: string) {
    const votingProject = await this.prisma.votingProject.findUnique({
      where: { id },
      include: this.voteIncludes,
    });

    if (!votingProject) {
      throw new NotFoundException('Заявка не найдена');
    }

    return votingProject;
  }

  // ============================================
  // 3. СОЗДАТЬ ЗАЯВКУ
  // СОЗАДТЕЛЬ (ТИМЛИД ИЛИ РАЗАРАБОТЧИК)  СТАНОВИТСЯ ИНИЦИАТАРОМ И ДОБАВЛЯЕТСЯ СВОЙ ГОЛОС (votes)
  // ============================================

  async createVotingProject(
    userId: string,
    userRole: string,
    dto: CreateProjectVouteDto,
  ) {
    const activeVotesCount = await this.prisma.votingProject.count({
      where: {
        initiatorId: userId,
        status: { in: ['OPEN_FOR_TEAMLEAD', 'PICKED_BY_TEAMLEAD'] },
      },
    });

    if (activeVotesCount >= 3) {
      throw new BadRequestException(
        'У вас уже есть 3 активные заявки. Дождитесь завершения одной из них.',
      );
    }

    const isTeamlead = userRole === 'TEAMLEAD';

    const votingProject = await this.prisma.votingProject.create({
      data: {
        archivedAt: null,
        initiatorId: userId,
        votes: 1,
        status: isTeamlead ? 'PICKED_BY_TEAMLEAD' : 'OPEN_FOR_TEAMLEAD',
        name: dto.name,
        description: dto.description,
        techStack: dto.techStack || [],
        unassignedSince: isTeamlead ? null : new Date(),
        votesList: {
          create: { userId }, // создаём связанный голос
        },
      },
      include: this.voteIncludes,
    });

    return votingProject;
  }

  // ============================================
  // 4. ОБНОВИТЬ ЗАЯВКУ
  // ============================================
  // async updateVote(id: string, userId: string, dto: UpdateProjectVouteDto) {
  //   const project = await this.prisma.votingProject.findUnique({
  //     where: { id },
  //   });

  //   if (!project) {
  //     throw new NotFoundException('Заявка не найдена');
  //   }

  //   if (project.initiatorId !== userId) {
  //     throw new ForbiddenException('Вы не автор этой заявки');
  //   }

  //   if (project.status !== 'OPEN_FOR_TEAMLEAD') {
  //     throw new BadRequestException(
  //       'Редактировать можно только открытые заявки',
  //     );
  //   }

  //   if (dto.name && dto.name !== project.name) {
  //     const duplicate = await this.prisma.votingProject.findFirst({
  //       where: {
  //         name: dto.name,
  //         status: 'OPEN_FOR_TEAMLEAD',
  //         NOT: { id },
  //       },
  //     });

  //     if (duplicate) {
  //       throw new ConflictException('Заявка с таким названием уже существует');
  //     }
  //   }

  //   return this.prisma.votingProject.update({
  //     where: { id },
  //     data: {
  //       ...(dto.name !== undefined && { name: dto.name }),
  //       ...(dto.description !== undefined && { description: dto.description }),
  //       ...(dto.techStack !== undefined && { techStack: dto.techStack }),
  //     },
  //     include: this.voteIncludes,
  //   });
  // }

  // ============================================
  // 7. ПОЛУЧИТЬ СТАТИСТИКУ
  // ============================================
  async getStats() {}

  // ============================================
  // 8. ПОЛУЧИТЬ МОИ ЗАЯВКИ
  // ============================================
  async getMyProjects(userId: string) {
    return this.prisma.votingProject.findMany({
      where: {
        OR: [{ initiatorId: userId }],
      },
      include: this.voteIncludes,
      orderBy: { createdAt: 'desc' },
    });
  }

  // ============================================
  // 13. ТИМЛИД БЕРЕТ ПРОЕКТ (чужой)
  // меняем статус прокта.
  // добавлям голос.
  // ============================================
  async takeProjectByTemlead(id: string, userId: string, userRole: string) {
    if (userRole !== 'TEAMLEAD') {
      throw new ForbiddenException('Взять проект может только тимлид');
    }

    const project = await this.prisma.votingProject.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    if (project.status == 'PICKED_BY_TEAMLEAD') {
      throw new BadRequestException('У этого проекта уже есть тимлид');
    }

    const updated = await this.prisma.votingProject.update({
      where: { id },
      data: {
        votes: { increment: 1 },
        status: 'PICKED_BY_TEAMLEAD',
        unassignedSince: null,
        votesList: {
          create: { userId }, // создаём голос вместе с проектом
        },
      },
      include: this.voteIncludes,
    });

    return updated;
  }

  // ============================================
  // 12. ТИМЛИД ПОКИДАЕТ ПРОЕКТ
  // меняем статус прокта.
  // снимаем голос.
  // ============================================
  async leaveProjectByTemlead(
    projectId: string,
    userId: string,
    userRole: string,
  ) {
    if (userRole !== 'TEAMLEAD') {
      throw new ForbiddenException('Покинуть проект может только тимлид');
    }

    const project = await this.prisma.votingProject.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    const updated = await this.prisma.votingProject.update({
      where: { id: projectId },
      data: {
        votes: { decrement: 1 },
        initiatorId: userId,
        status: 'OPEN_FOR_TEAMLEAD',
        unassignedSince: null,
        votesList: {
          deleteMany: { userId: userId }, // создаём голос вместе с проектом
        },
      },
      include: this.voteIncludes,
    });

    return updated;
  }

  // ============================================
  // 12. ИНЦИАТОР(ТИМЛИД ИЛИ РАЗАРАБОТЧИК) ПОКИДАЕТ ПРОЕКТ
  //  ИНЦИАТОР СНИМАЕТ СВОЙ ГОЛОС С ПРОЕКТА (votes), но остается как ИНЦИАТОР проека
  // в проекте не учавствует
  // ============================================

  async leaveProjectByInitiator(
    projectId: string,
    user: UserJwtType,

    reason?: string,
  ) {
    // 1. Загружаем проект с инициатором и голосами
    const votingProject = await this.prisma.votingProject.findUnique({
      where: { id: projectId },
      include: {
        initiator: { select: { id: true, role: true, name: true } },
        votesList: true,
      },
    });

    if (!votingProject) {
      throw new NotFoundException('Проект не найден');
    }

    // 2. Только инициатор может покинуть проект этим методом
    if (votingProject.initiatorId !== user.id) {
      throw new ForbiddenException('Только инициатор может покинуть проект');
    }

    // 3. Находим голос инициатора
    const ownVote = votingProject.votesList.find(
      (vote) => vote.userId === user.id,
    );

    if (!ownVote) {
      throw new BadRequestException(
        'Вы не числитесь в списке голосующих по этому проекту',
      );
    }

    // 4. Проверяем, что проект в подходящем статусе
    //    (нельзя покинуть уже запущенный/закрытый проект)
    if (votingProject.status === 'LAUNCHED') {
      throw new BadRequestException(
        'Нельзя покинуть запущенный или закрытый проект',
      );
    }

    // 5. Роль инициатора берём из проекта, а не из токена —
    //    так надёжнее, если пользователь мог менять роль.
    const isInitiatorTeamlead = votingProject.initiator?.role === 'TEAMLEAD';

    // 6. Транзакция: удаляем голос + обновляем проект
    const updated = await this.prisma.$transaction(async (tx) => {
      await tx.votes.delete({ where: { id: ownVote.id } });
      return tx.votingProject.update({
        where: { id: projectId },
        data: {
          votes: { decrement: 1 },
          // Если уходит тимлид-инициатор — открываем проект
          // для нового тимлида и перезапускаем SLA-таймер
          status: isInitiatorTeamlead
            ? 'OPEN_FOR_TEAMLEAD'
            : 'PICKED_BY_TEAMLEAD',
          unassignedSince: new Date(),
        },
        include: this.voteIncludes,
      });
    });

    return {
      success: true,
      message: isInitiatorTeamlead
        ? `Вы покинули проект "${votingProject.name}" как тимлид. Проект снова открыт для нового тимлида.${
            reason ? ` Причина: ${reason}` : ''
          }`
        : `Вы сняли свой голос с проекта "${votingProject.name}".${
            reason ? ` Причина: ${reason}` : ''
          }`,
      data: updated,
    };
  }

  // ============================================
  // 13. ИНЦИАТОР(ТИМЛИД ИЛИ РАЗАРАБОТЧИК) БЕРЕТ ПРОЕКТ (обратно покинутый)
  // ВОЗВРАЩАЕТ ГОЛОС
  // в проекте не учавствует
  // ============================================

  async takeProjectByInitiator(projectId: string, user: UserJwtType) {
    // 1. Загружаем проект
    const votingProject = await this.prisma.votingProject.findUnique({
      where: { id: projectId },
      include: {
        votesList: true,
      },
    });

    if (!votingProject) {
      throw new NotFoundException('Проект не найден');
    }

    // 2. Только инициатор может взять свой проект
    if (votingProject.initiatorId !== user.id) {
      throw new ForbiddenException(
        'Только инициатор может взять проект обратно',
      );
    }

    // 3. Проект должен быть открыт для взятия
    if (votingProject.status !== 'OPEN_FOR_TEAMLEAD') {
      throw new BadRequestException('Проект нельзя взять в текущем статусе');
    }

    // 4. Проверяем, нет ли уже голоса у этого пользователя
    const alreadyVoted = votingProject.votesList.some(
      (vote) => vote.userId === user.id,
    );

    if (alreadyVoted) {
      throw new BadRequestException('Вы уже числитесь в списке голосующих');
    }

    // 5. Определяем статус в зависимости от роли инициатора
    const isInitiatorTeamlead = user.role === 'TEAMLEAD';

    // 6. Создаём голос + обновляем проект одной транзакцией
    const updated = await this.prisma.$transaction(async (tx) => {
      await tx.votes.create({
        data: { votingProjectId: projectId, userId: user.id },
      });

      return tx.votingProject.update({
        where: { id: projectId },
        data: {
          votes: { increment: 1 },
          // Статус меняем если тимлид ущел
          status: isInitiatorTeamlead
            ? 'OPEN_FOR_TEAMLEAD'
            : 'PICKED_BY_TEAMLEAD',

          unassignedSince: null,
        },
        include: this.voteIncludes,
      });
    });

    return {
      success: true,
      message: isInitiatorTeamlead
        ? `Вы взяли проект "${votingProject.name}" как тимлид`
        : `Вы вернулись в проект "${votingProject.name}" как разработчик`,
      data: updated,
    };
  }

  // ============================================
  // ПРОГОЛОСОВАТЬ ЗА ПРОЕКТ (для разработчков)
  // ============================================
  async giveVote(projectId: string, userId: string) {
    const project = await this.prisma.votingProject.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    if (project.status == 'LAUNCHED') {
      throw new BadRequestException('Голосование по этой заявке закрыто');
    }

    const existingVote = await this.prisma.votes.findUnique({
      where: {
        votingProjectId_userId: { votingProjectId: projectId, userId },
      },
    });

    if (existingVote) {
      throw new ConflictException('Вы уже проголосовали за этот проект');
    }

    const updated = await this.prisma.$transaction([
      this.prisma.votes.create({
        data: { votingProjectId: projectId, userId },
      }),
      this.prisma.votingProject.update({
        where: { id: projectId },
        data: { votes: { increment: 1 } },
        include: this.voteIncludes,
      }),
    ]);

    return updated;
  }

  // ============================================
  // СНЯТЬ СВОЙ ГОЛОС (для разработчков)
  // ============================================
  async removeVote(projectId: string, userId: string) {
    const project = await this.prisma.votingProject.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    const existingVote = await this.prisma.votes.findUnique({
      where: {
        votingProjectId_userId: { votingProjectId: projectId, userId },
      },
    });

    if (!existingVote) {
      throw new NotFoundException('Вы не голосовали за этот проект');
    }

    const [, updated] = await this.prisma.$transaction([
      this.prisma.votes.delete({ where: { id: existingVote.id } }),
      this.prisma.votingProject.update({
        where: { id: projectId },
        data: { votes: { decrement: 1 } },
        include: this.voteIncludes,
      }),
    ]);

    return updated;
  }
  // ============================================
  // ЗАПУСТИТЬ ПРОЕКТ ИЗ ГОЛОСОВАНИЯ (финальный отбор команды)
  //(для тимлида)
  // ============================================
  async launchProject(
    votingProjectId: string,
    userId: string,
    dto: {
      projectUrl: string;
      acceptedDeveloperIds: string[];
      rejectedDeveloperIds: string[];
    },
  ) {
    const votingProject = await this.prisma.votingProject.findUnique({
      where: { id: votingProjectId },
      include: {
        initiator: true,
        votesList: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true, role: true },
            },
          },
        },
      },
    });

    if (!votingProject) {
      throw new NotFoundException('Проект не найден');
    }

    //Находим тимлида, который взял проект (проголосовал)
    const assignedTeamlead =
      votingProject.votesList?.find((vote) => vote.user?.role === 'TEAMLEAD')
        ?.user ?? null;

    const isInitiatorTeamlead =
      votingProject.initiatorId === userId &&
      votingProject.initiator?.role === 'TEAMLEAD';

    const isAssignedTeamlead = assignedTeamlead?.id === userId;

    // Запустить может тимлид-инициатор ИЛИ тимлид, принявший проект позже
    if (!isInitiatorTeamlead && !isAssignedTeamlead) {
      throw new ForbiddenException('Только тимлид проекта может его запустить');
    }
    // Запускать можно только уже взятый проект — тимлид должен был
    // сначала принять его через pickUpProject
    if (votingProject.status !== 'PICKED_BY_TEAMLEAD') {
      throw new BadRequestException(
        'Сначала нужно принять проект, прежде чем его запускать',
      );
    }

    await this.notificationsService.votedParticipantsNotification({
      projectUrl: dto.projectUrl,
      acceptedDeveloperIds: dto.acceptedDeveloperIds,
      rejectedDeveloperIds: dto.rejectedDeveloperIds,
      senderId: userId,
      projectName: votingProject.name,
    });

    return {
      message: 'ok',
    };
  }

  async restoreFromArchive(projectId: string, userId: string) {
    // 1. Загружаем проект с инициатором
    const votingProject = await this.prisma.votingProject.findUnique({
      where: { id: projectId },
      include: {
        initiator: { select: { id: true, role: true, name: true } },
      },
    });

    if (!votingProject) {
      throw new NotFoundException('Проект не найден');
    }

    // 2. Проверяем, что проект действительно в архиве
    if (votingProject.status !== 'ARCHIVED') {
      throw new BadRequestException('Проект не находится в архиве');
    }

    // 3. Только инициатор может вернуть проект
    if (votingProject.initiatorId !== userId) {
      throw new ForbiddenException(
        'Только инициатор может вернуть проект из архива',
      );
    }

    // 4. Определяем целевой статус по роли инициатора
    //    - тимлид-инициатор → сразу владеет проектом
    //    - разработчик-инициатор → ждёт тимлида
    const isInitiatorTeamlead = votingProject.initiator?.role === 'TEAMLEAD';

    const newStatus = isInitiatorTeamlead
      ? 'PICKED_BY_TEAMLEAD'
      : 'OPEN_FOR_TEAMLEAD';

    // 5. Обновляем проект
    const updated = await this.prisma.votingProject.update({
      where: { id: projectId },
      data: {
        status: newStatus,
        archivedAt: null,
        // Для тимлида — SLA не тикает, он владелец
        // Для разработчика — SLA стартует заново
        unassignedSince: isInitiatorTeamlead ? null : new Date(),
      },
      include: this.voteIncludes,
    });

    // 6. Уведомляем инициатора — приятный UX-бонус
    await this.notificationsService.create({
      receiverId: userId,
      senderId: userId,
      type: 'PROJECT_RESTORED',
      category: 'PROJECT',
      priority: 'NORMAL',
      message: `Проект "${votingProject.name}"возвращён из архива и снова активен.`,
    });

    return {
      success: true,
      message: `Проект "${votingProject.name}" возвращён из архива`,
      data: updated,
    };
  }
}
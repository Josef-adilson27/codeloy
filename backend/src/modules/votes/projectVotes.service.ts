import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { Prisma, VoteStatus } from '@prisma/client';
import * as cron from 'node-cron';
import { UserJwtType } from '../auth/user.types.ts/user.types';
import { NotificationsService } from '../notifications/notification.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectVouteDto } from './dto/create-vote.dto';
import { GetVotingProjectsDto } from './dto/get-voting-projects.dto';
import { UpdateProjectVouteDto } from './dto/update-vote.dto';

@Injectable()
export class ProjectVoteService implements OnModuleInit {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) {}

  // 14 дней ожидания тимлида / достаточного интереса
  private readonly SLA_MS = 14 * 24 * 60 * 60 * 1000;
  private readonly cronSchedule = '0 * * * *';

  onModuleInit() {
    cron.schedule(this.cronSchedule, async () => {
      await this.archiveExpiredProjects();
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
      select: { id: true },
    },
  } as const;

  /**
   * Единая синхронизация статуса и счётчика голосов по составу участников:
   * - Проект имеет статус PICKED_BY_TEAMLEAD тогда и только тогда,
   *   когда среди участников голосования есть пользователь с ролью TEAMLEAD.
   * - initiatorId никогда не меняется после создания заявки.
   */
  private async syncActiveProjectState(
    tx: Prisma.TransactionClient,
    projectId: string,
    fallbackUnassignedSince: Date | null,
  ) {
    const votes = await tx.votes.findMany({
      where: { votingProjectId: projectId },
      include: { user: { select: { id: true, role: true } } },
    });

    const hasTeamlead = votes.some((v) => v.user?.role === 'TEAMLEAD');

    return tx.votingProject.update({
      where: { id: projectId },
      data: {
        votes: votes.length,
        status: hasTeamlead ? 'PICKED_BY_TEAMLEAD' : 'OPEN_FOR_TEAMLEAD',
        unassignedSince: hasTeamlead
          ? null
          : (fallbackUnassignedSince ?? new Date()),
      },
      include: this.voteIncludes,
    });
  }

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

    const where: Prisma.VotingProjectWhereInput = {};

    if (search && search.trim()) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (status) {
      where.status = status as VoteStatus;
    }

    if (techStack && techStack.length > 0) {
      where.techStack = { hasSome: techStack };
    }

    if (initiatorId) {
      where.initiatorId = initiatorId;
    }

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

    const total = await this.prisma.votingProject.count({ where });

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
  // Автор становится инициатором (неизменно) и автоматически голосует.
  // Если автор — TEAMLEAD, проект сразу считается взятым тимлидом.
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

    return this.prisma.votingProject.create({
      data: {
        archivedAt: null,
        initiatorId: userId,
        votes: 1,
        status: isTeamlead ? 'PICKED_BY_TEAMLEAD' : 'OPEN_FOR_TEAMLEAD',
        name: dto.name.trim(),
        description: dto.description.trim(),
        techStack: dto.techStack || [],
        unassignedSince: isTeamlead ? null : new Date(),
        votesList: {
          create: { userId },
        },
      },
      include: this.voteIncludes,
    });
  }

  // ============================================
  // 4. ОБНОВИТЬ ЗАЯВКУ
  // ============================================
  async updateVote(
    id: string,
    userId: string,
    userRole: string,
    dto: UpdateProjectVouteDto,
  ) {
    const project = await this.prisma.votingProject.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    if (project.initiatorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Вы не автор этой заявки');
    }

    if (project.status === 'LAUNCHED') {
      throw new BadRequestException('Запущенную заявку нельзя редактировать');
    }

    const trimmedName = dto.name?.trim();
    if (trimmedName && trimmedName !== project.name) {
      const duplicate = await this.prisma.votingProject.findFirst({
        where: {
          name: trimmedName,
          status: { in: ['OPEN_FOR_TEAMLEAD', 'PICKED_BY_TEAMLEAD'] },
          NOT: { id },
        },
      });

      if (duplicate) {
        throw new ConflictException('Заявка с таким названием уже существует');
      }
    }

    return this.prisma.votingProject.update({
      where: { id },
      data: {
        ...(dto.name !== undefined && { name: dto.name.trim() }),
        ...(dto.description !== undefined && {
          description: dto.description.trim(),
        }),
        ...(dto.techStack !== undefined && { techStack: dto.techStack }),
      },
      include: this.voteIncludes,
    });
  }

  // ============================================
  // 5. УДАЛИТЬ ЗАЯВКУ
  // ============================================
  async deleteVote(id: string, userId: string, userRole: string) {
    const project = await this.prisma.votingProject.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    if (project.initiatorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Вы не автор этой заявки');
    }

    if (project.status === 'LAUNCHED') {
      throw new BadRequestException('Запущенную заявку нельзя удалить');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.votes.deleteMany({ where: { votingProjectId: id } });
      await tx.votingProjectComment.deleteMany({
        where: { votingProjectId: id },
      });
      await tx.votingProject.delete({ where: { id } });
    });

    return { success: true };
  }

  // ============================================
  // 6. ПОЛУЧИТЬ СТАТИСТИКУ И МОИ ЗАЯВКИ
  // ============================================
  async getStats() {
    const [total, open, picked, launched] = await Promise.all([
      this.prisma.votingProject.count(),
      this.prisma.votingProject.count({
        where: { status: 'OPEN_FOR_TEAMLEAD' },
      }),
      this.prisma.votingProject.count({
        where: { status: 'PICKED_BY_TEAMLEAD' },
      }),
      this.prisma.votingProject.count({ where: { status: 'LAUNCHED' } }),
    ]);

    return {
      total,
      byStatus: { open, picked, closed: launched },
    };
  }

  async getMyProjects(userId: string) {
    return this.prisma.votingProject.findMany({
      where: { initiatorId: userId },
      include: this.voteIncludes,
      orderBy: { createdAt: 'desc' },
    });
  }

  // ============================================
  // 7. ТИМЛИД БЕРЁТ ЗАЯВКУ (инициатор или любой другой тимлид)
  // ============================================
  async takeProjectByTemlead(
    projectId: string,
    userId: string,
    userRole: string,
  ) {
    if (userRole !== 'TEAMLEAD') {
      throw new ForbiddenException('Взять проект может только тимлид');
    }

    return this.prisma.$transaction(async (tx) => {
      const project = await tx.votingProject.findUnique({
        where: { id: projectId },
        include: {
          votesList: { include: { user: { select: { id: true, role: true } } } },
        },
      });

      if (!project) {
        throw new NotFoundException('Заявка не найдена');
      }

      if (project.status === 'LAUNCHED') {
        throw new BadRequestException('Запущенный проект нельзя взять снова');
      }

      if (project.status === 'ARCHIVED') {
        throw new BadRequestException(
          'Проект находится в архиве. Сначала инициатор должен вернуть его.',
        );
      }

      const existingTeamlead = project.votesList.find(
        (v) => v.user?.role === 'TEAMLEAD',
      );

      if (existingTeamlead && existingTeamlead.userId !== userId) {
        throw new BadRequestException('У этого проекта уже есть тимлид');
      }

      if (existingTeamlead?.userId === userId) {
        // Если голос тимлида уже есть, просто синхронизируем статус
        return this.syncActiveProjectState(tx, projectId, null);
      }

      await tx.votes.create({
        data: { votingProjectId: projectId, userId },
      });

      return this.syncActiveProjectState(tx, projectId, null);
    });
  }

  // ============================================
  // 8. ТИМЛИД ПОКИДАЕТ ЗАЯВКУ (инициатор или любой другой тимлид)
  // initiatorId не перезаписывается; при отсутствии другого тимлида статус
  // переходит в OPEN_FOR_TEAMLEAD и запускается SLA-таймер.
  // ============================================
  async leaveProjectByTemlead(
    projectId: string,
    userId: string,
    userRole: string,
    reason?: string,
  ) {
    if (userRole !== 'TEAMLEAD') {
      throw new ForbiddenException('Покинуть проект может только тимлид');
    }

    const { updated, otherParticipantIds, projectName } =
      await this.prisma.$transaction(async (tx) => {
        const project = await tx.votingProject.findUnique({
          where: { id: projectId },
          include: {
            votesList: true,
          },
        });

        if (!project) {
          throw new NotFoundException('Заявка не найдена');
        }

        if (project.status === 'LAUNCHED' || project.status === 'ARCHIVED') {
          throw new BadRequestException(
            'Нельзя покинуть запущенный или архивный проект',
          );
        }

        const ownVote = project.votesList.find((v) => v.userId === userId);
        if (!ownVote) {
          throw new BadRequestException('Вы не участвуете в этом проекте');
        }

        await tx.votes.delete({ where: { id: ownVote.id } });

        const synced = await this.syncActiveProjectState(
          tx,
          projectId,
          new Date(),
        );

        const recipients = new Set<string>();
        if (project.initiatorId && project.initiatorId !== userId) {
          recipients.add(project.initiatorId);
        }
        for (const v of project.votesList) {
          if (v.userId !== userId) recipients.add(v.userId);
        }

        return {
          updated: synced,
          otherParticipantIds: Array.from(recipients),
          projectName: project.name,
        };
      });

    if (otherParticipantIds.length > 0) {
      const cleanReason = reason?.trim();
      const message = cleanReason
        ? `Тимлид покинул заявку «${projectName}». Причина: ${cleanReason}. Проект снова ищет тимлида.`
        : `Тимлид покинул заявку «${projectName}». Проект снова открыт для поиска тимлида.`;

      await Promise.all(
        otherParticipantIds.map((receiverId) =>
          this.notificationsService.create({
            receiverId,
            senderId: userId,
            type: 'VOTING_TEAMLEAD_LEFT',
            category: 'PROJECT',
            priority: 'NORMAL',
            message,
            url: `/profile/votes/${projectId}`,
          }),
        ),
      );
    }

    return updated;
  }

  // ============================================
  // 9. СОХРАНЕНИЕ СОВМЕСТИМОСТИ ДЛЯ РОУТОВ ИНИЦИАТОРА
  // Единая логика вместо дублирующих веток с перепутанными статусами.
  // ============================================
  async takeProjectByInitiator(projectId: string, user: UserJwtType) {
    if (user.role === 'TEAMLEAD') {
      const data = await this.takeProjectByTemlead(
        projectId,
        user.id,
        user.role,
      );
      return {
        success: true,
        message: `Вы взяли проект «${data.name}» как тимлид`,
        data,
      };
    }

    const data = await this.giveVote(projectId, user.id);
    return {
      success: true,
      message: `Вы вернулись в проект «${data.name}» как участник`,
      data,
    };
  }

  async leaveProjectByInitiator(
    projectId: string,
    user: UserJwtType,
    reason?: string,
  ) {
    const project = await this.prisma.votingProject.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    if (project.initiatorId !== user.id) {
      throw new ForbiddenException('Только инициатор может выполнить это действие');
    }

    if (user.role === 'TEAMLEAD') {
      const data = await this.leaveProjectByTemlead(
        projectId,
        user.id,
        user.role,
        reason,
      );
      return {
        success: true,
        message: `Вы покинули проект «${data.name}». Он снова открыт для тимлидов.`,
        data,
      };
    }

    const data = await this.removeVote(projectId, user.id);
    return {
      success: true,
      message: `Вы сняли голос с проекта «${data.name}»`,
      data,
    };
  }

  // ============================================
  // 10. ГОЛОСОВАНИЕ РАЗРАБОТЧИКОВ
  // ============================================
  async giveVote(projectId: string, userId: string) {
    return this.prisma.$transaction(async (tx) => {
      const [project, voter] = await Promise.all([
        tx.votingProject.findUnique({
          where: { id: projectId },
          include: {
            votesList: {
              include: { user: { select: { id: true, role: true } } },
            },
          },
        }),
        tx.user.findUnique({
          where: { id: userId },
          select: { id: true, role: true },
        }),
      ]);

      if (!project) {
        throw new NotFoundException('Заявка не найдена');
      }

      if (project.status === 'LAUNCHED' || project.status === 'ARCHIVED') {
        throw new BadRequestException('Голосование по этой заявке закрыто');
      }

      const existingVote = project.votesList.find((v) => v.userId === userId);
      if (existingVote) {
        throw new ConflictException('Вы уже проголосовали за этот проект');
      }

      if (
        voter?.role === 'TEAMLEAD' &&
        project.votesList.some((v) => v.user?.role === 'TEAMLEAD')
      ) {
        throw new BadRequestException('У этого проекта уже есть тимлид');
      }

      await tx.votes.create({
        data: { votingProjectId: projectId, userId },
      });

      return this.syncActiveProjectState(
        tx,
        projectId,
        project.unassignedSince,
      );
    });
  }

  async removeVote(projectId: string, userId: string) {
    return this.prisma.$transaction(async (tx) => {
      const project = await tx.votingProject.findUnique({
        where: { id: projectId },
        include: { votesList: true },
      });

      if (!project) {
        throw new NotFoundException('Заявка не найдена');
      }

      if (project.status === 'LAUNCHED' || project.status === 'ARCHIVED') {
        throw new BadRequestException('Нельзя изменить голос в закрытой заявке');
      }

      const existingVote = project.votesList.find((v) => v.userId === userId);
      if (!existingVote) {
        throw new NotFoundException('Вы не голосовали за этот проект');
      }

      await tx.votes.delete({ where: { id: existingVote.id } });

      return this.syncActiveProjectState(
        tx,
        projectId,
        project.unassignedSince ?? new Date(),
      );
    });
  }

  // ============================================
  // 11. ЗАПУСК ПРОЕКТА ИЗ ГОЛОСОВАНИЯ
  // Переводит заявку в статус LAUNCHED и рассылает приглашения.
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
      throw new NotFoundException('Заявка не найдена');
    }

    if (votingProject.status === 'LAUNCHED') {
      throw new BadRequestException('Этот проект уже запущен');
    }

    if (votingProject.status !== 'PICKED_BY_TEAMLEAD') {
      throw new BadRequestException(
        'Сначала тимлид должен взять заявку, прежде чем её запускать',
      );
    }

    const assignedTeamlead =
      votingProject.votesList?.find((vote) => vote.user?.role === 'TEAMLEAD')
        ?.user ?? null;

    const isTeamleadOwner =
      assignedTeamlead?.id === userId ||
      (votingProject.initiatorId === userId &&
        votingProject.initiator?.role === 'TEAMLEAD');

    if (!isTeamleadOwner) {
      throw new ForbiddenException('Только тимлид проекта может его запустить');
    }

    const cleanProjectUrl =
      typeof dto.projectUrl === 'string' ? dto.projectUrl.trim() : '';
    if (!/^(https?:\/\/[^\s]+|\/(?!\/)[^\s]*)$/.test(cleanProjectUrl)) {
      throw new BadRequestException(
        'Укажите корректную ссылку на проект (начинается с https://, http:// или /)',
      );
    }

    await this.notificationsService.votedParticipantsNotification({
      projectUrl: cleanProjectUrl,
      acceptedDeveloperIds: dto.acceptedDeveloperIds ?? [],
      rejectedDeveloperIds: dto.rejectedDeveloperIds ?? [],
      senderId: userId,
      projectName: votingProject.name,
    });

    const updated = await this.prisma.votingProject.update({
      where: { id: votingProjectId },
      data: {
        status: 'LAUNCHED',
        unassignedSince: null,
      },
      include: this.voteIncludes,
    });

    return {
      message: 'ok',
      data: updated,
    };
  }

  // ============================================
  // 12. ВОССТАНОВЛЕНИЕ ИЗ АРХИВА
  // ============================================
  async restoreFromArchive(
    projectId: string,
    userId: string,
    userRole: string,
  ) {
    const votingProject = await this.prisma.votingProject.findUnique({
      where: { id: projectId },
      include: {
        initiator: { select: { id: true, role: true, name: true } },
        votesList: {
          include: { user: { select: { id: true, role: true } } },
        },
      },
    });

    if (!votingProject) {
      throw new NotFoundException('Заявка не найдена');
    }

    if (votingProject.status !== 'ARCHIVED') {
      throw new BadRequestException('Заявка не находится в архиве');
    }

    if (votingProject.initiatorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException(
        'Только инициатор может вернуть заявку из архива',
      );
    }

    const hasTeamlead = votingProject.votesList.some(
      (v) => v.user?.role === 'TEAMLEAD',
    );

    const updated = await this.prisma.votingProject.update({
      where: { id: projectId },
      data: {
        status: hasTeamlead ? 'PICKED_BY_TEAMLEAD' : 'OPEN_FOR_TEAMLEAD',
        archivedAt: null,
        unassignedSince: hasTeamlead ? null : new Date(),
      },
      include: this.voteIncludes,
    });

    await this.notificationsService.create({
      receiverId: userId,
      senderId: userId,
      type: 'PROJECT_RESTORED',
      category: 'PROJECT',
      priority: 'NORMAL',
      message: `Проект «${votingProject.name}» возвращён из архива и снова активен.`,
      url: `/profile/votes/${projectId}`,
    });

    return {
      success: true,
      message: `Проект «${votingProject.name}» возвращён из архива`,
      data: updated,
    };
  }
}
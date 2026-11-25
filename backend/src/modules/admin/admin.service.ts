import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, ProjectStatus, User, UserRole } from '@prisma/client';
import {
  GetAdminProjectsDto,
  GetAdminUsersDto,
  GetAdminVacanciesDto,
  UpdateAdminProjectStatusDto,
} from '../dto/admin-query.dto';

export interface AdminUserView {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  level: string;
  rating: number;
  techStack: string[];
  location: string | null;
  experience: number;
  completedProjectsCount: number;
  reviewsCount: number;
  specialization: string | null;
  isBusy: boolean;
  isBlocked: boolean;
  status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED';
  joinedAt: Date | string;
  updatedAt: Date | string;
  deletedAt: Date | string | null;
}

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  private sanitizeUser(user: Partial<User> & { id: string }): AdminUserView {
    const isBlocked = Boolean(user.deletedAt);
    const status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED' = isBlocked
      ? 'BLOCKED'
      : user.isBusy
        ? 'INACTIVE'
        : 'ACTIVE';

    return {
      id: user.id,
      name: user.name ?? '',
      email: user.email ?? '',
      avatar: user.avatar ?? '',
      role: (user.role as UserRole) ?? UserRole.DEVELOPER,
      level: user.level ?? 'JUNIOR',
      rating: Number(user.rating ?? 0),
      techStack: Array.isArray(user.techStack) ? user.techStack : [],
      location: user.location ?? null,
      experience: Number(user.experience ?? 0),
      completedProjectsCount: Number(user.completedProjectsCount ?? 0),
      reviewsCount: Number(user.reviewsCount ?? 0),
      specialization: user.specialization ?? null,
      isBusy: Boolean(user.isBusy),
      isBlocked,
      status,
      joinedAt: user.joinedAt ?? new Date(),
      updatedAt: user.updatedAt ?? new Date(),
      deletedAt: user.deletedAt ?? null,
    };
  }

  private async deleteProjectWithTx(tx: any, projectId: string) {
    const tasks = await tx.task.findMany({
      where: { projectId },
      select: { id: true },
    });
    const taskIds = tasks.map((t: { id: string }) => t.id);

    if (taskIds.length > 0) {
      await tx.taskCommentRead.deleteMany({
        where: { taskId: { in: taskIds } },
      });
      await tx.taskComment.deleteMany({
        where: { taskId: { in: taskIds } },
      });
      await tx.taskHistory.deleteMany({
        where: { taskId: { in: taskIds } },
      });
      await tx.taskMessage.deleteMany({
        where: { taskId: { in: taskIds } },
      });
    }

    await tx.task.deleteMany({ where: { projectId } });
    await tx.projectRequiredRole.deleteMany({ where: { projectId } });
    await tx.link.deleteMany({ where: { projectId } });
    await tx.projectMessage.deleteMany({ where: { projectId } });
    await tx.joinRequest.deleteMany({ where: { projectId } });
    await tx.joinInvitation.deleteMany({ where: { projectId } });
    await tx.notification.deleteMany({ where: { projectId } });
    await tx.projectParticipant.deleteMany({ where: { projectId } });
    await tx.teamleadProjectsDetails.deleteMany({
      where: { teamlead_ProjectId: projectId },
    });
    await tx.developerProjectsDetails.deleteMany({
      where: { developer_ProjectId: projectId },
    });
    await tx.mentorProjectsDetails.deleteMany({
      where: { mentor_ProjectId: projectId },
    });

    await tx.project.delete({ where: { id: projectId } });
  }

  // ============================================
  // ДАШБОРД И АНАЛИТИКА
  // ============================================
  async getDashboardStats() {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [allUsers, allProjects, allRoles, totalIdeas, totalArticles] =
      await Promise.all([
        this.prisma.user.findMany({ orderBy: { joinedAt: 'desc' } }),
        this.prisma.project.findMany({ orderBy: { createdAt: 'desc' } }),
        this.prisma.projectRequiredRole.findMany(),

        this.prisma.ideaProject.count(),
        this.prisma.article.count(),
      ]);

    const userMap = new Map(allUsers.map((u) => [u.id, u]));

    const blockedUsers = allUsers.filter((u) => Boolean(u.deletedAt)).length;
    const activeUsers = allUsers.length - blockedUsers;
    const newUsersLast7Days = allUsers.filter(
      (u) => new Date(u.joinedAt) >= sevenDaysAgo,
    ).length;

    const rolesBreakdown = {
      DEVELOPER: allUsers.filter((u) => u.role === UserRole.DEVELOPER).length,
      TEAMLEAD: allUsers.filter((u) => u.role === UserRole.TEAMLEAD).length,
      MENTOR: allUsers.filter((u) => u.role === UserRole.MENTOR).length,
      ADMIN: allUsers.filter((u) => u.role === UserRole.ADMIN).length,
    };

    const projectStatusBreakdown = {
      ACTIVE: allProjects.filter((p) => p.status === ProjectStatus.ACTIVE)
        .length,
      PAUSED: allProjects.filter((p) => p.status === ProjectStatus.PAUSED)
        .length,
      COMPLETED: allProjects.filter((p) => p.status === ProjectStatus.COMPLETED)
        .length,
      ARCHIVED: allProjects.filter((p) => p.status === ProjectStatus.ARCHIVED)
        .length,
    };

    const newProjectsLast7Days = allProjects.filter(
      (p) => new Date(p.createdAt) >= sevenDaysAgo,
    ).length;

    const openVacancies = allRoles.filter(
      (r) => Number(r.count ?? 0) > Number(r.filledCount ?? 0),
    );
    const openPositionsCount = openVacancies.reduce(
      (sum, r) =>
        sum + Math.max(0, Number(r.count ?? 0) - Number(r.filledCount ?? 0)),
      0,
    );

    const recentUsers = allUsers.slice(0, 5).map((u) => this.sanitizeUser(u));

    const recentProjects = allProjects.slice(0, 5).map((p) => {
      const teamlead = userMap.get(p.teamleadId);
      return {
        id: p.id,
        name: p.name,
        area: p.area,
        status: p.status,
        progress: Number(p.progress ?? 0),
        rating: Number(p.rating ?? 0),
        currentTeamCount: Number(p.currentTeamCount ?? 0),
        maxTeamCount: Number(p.maxTeamCount ?? 0),
        createdAt: p.createdAt,
        teamlead: teamlead
          ? {
              id: teamlead.id,
              name: teamlead.name,
              avatar: teamlead.avatar,
            }
          : null,
      };
    });

    return {
      overview: {
        totalUsers: allUsers.length,
        activeUsers,
        blockedUsers,
        newUsersLast7Days,
        totalProjects: allProjects.length,
        activeProjects: projectStatusBreakdown.ACTIVE,
        newProjectsLast7Days,
        totalVacancies: allRoles.length,
        openVacancies: openVacancies.length,
        openPositionsCount,
        totalIdeas,
        totalArticles,
      },
      rolesBreakdown,
      projectStatusBreakdown,
      recentUsers,
      recentProjects,
    };
  }

  // ============================================
  // ПОЛЬЗОВАТЕЛИ
  // ============================================
  async getAllUsers(filters: GetAdminUsersDto) {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 10;
    const search = filters.search?.trim().toLowerCase() ?? '';
    const sortBy = filters.sortBy ?? 'joinedAt';
    const sortOrder = filters.sortOrder ?? 'desc';

    //  ВАЖНО: фильтруем на уровне БД, а не в памяти
    const where: Prisma.UserWhereInput = {};

    //  Фильтр по роли
    if (filters.role) {
      where.role = filters.role;
    }

    //  Фильтр по технологиям
    if (filters.tech && filters.tech.length > 0) {
      where.techStack = { hasSome: filters.tech };
    }

    //  Поиск (name / email / specialization / techStack)
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { specialization: { contains: search, mode: 'insensitive' } },
        { techStack: { hasSome: [search] } },
      ];
    }

    //  Сортировка
    const orderBy: Prisma.UserOrderByWithRelationInput = (() => {
      switch (sortBy) {
        case 'name':
          return { name: sortOrder };
        case 'rating':
          return { rating: sortOrder };
        case 'completedProjectsCount':
          return { completedProjectsCount: sortOrder };
        default:
          return { joinedAt: sortOrder };
      }
    })();

    //  Запрос с пагинацией
    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          email: true,
          name: true,
          avatar: true,
          role: true,
          rating: true,
          techStack: true,
          specialization: true,
          completedProjectsCount: true,
          joinedAt: true,
    
        },
      }),
      this.prisma.user.count({ where }),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));

    return {
      items: users,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async updateUserRole(id: string, role: UserRole, currentAdminId: string) {
    if (id === currentAdminId && role !== UserRole.ADMIN) {
      throw new BadRequestException(
        'Нельзя снять права администратора с самого себя',
      );
    }

    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data: { role },
    });

    return this.sanitizeUser(updated);
  }

  async blockUser(id: string, currentAdminId: string) {
    // 👇 Нельзя заблокировать самого себя
    if (id === currentAdminId) {
      throw new BadRequestException('Нельзя заблокировать самого себя');
    }

    // 👇 Проверяем, что пользователь существует
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    // 👇 Блокируем (без удаления сессий)
    const updated = await this.prisma.user.update({
      where: { id },
      data: { status: 'BLOCKED' },
    });

    return this.sanitizeUser(updated);
  }

  async unblockUser(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data: { status: 'ACTIVE' },
    });

    return this.sanitizeUser(updated);
  }

  async deleteUser(id: string, currentAdminId: string) {
    if (id === currentAdminId) {
      throw new BadRequestException('Нельзя удалить собственный аккаунт');
    }

    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    await this.prisma.$transaction(async (tx) => {
      const teamleadProjects = await tx.project.findMany({
        where: { teamleadId: id },
        select: { id: true },
      });
      for (const proj of teamleadProjects) {
        await this.deleteProjectWithTx(tx, proj.id);
      }

      await tx.notification.deleteMany({
        where: { OR: [{ senderId: id }, { receiverId: id }] },
      });
      await tx.joinRequest.deleteMany({
        where: { OR: [{ senderId: id }, { receiverId: id }] },
      });
      await tx.joinInvitation.deleteMany({
        where: { OR: [{ senderId: id }, { receiverId: id }] },
      });
      await tx.directMessage.deleteMany({
        where: { OR: [{ senderId: id }, { receiverId: id }] },
      });
      await tx.messageReaction.deleteMany({ where: { userId: id } });
      await tx.projectMessage.deleteMany({ where: { authorId: id } });
      await tx.taskMessage.deleteMany({ where: { authorId: id } });
      await tx.taskComment.deleteMany({ where: { authorId: id } });
      await tx.taskHistory.deleteMany({ where: { changedBy: id } });
      await tx.vacancyApplication.deleteMany({ where: { candidateId: id } });
      await tx.votes.deleteMany({ where: { userId: id } });
      await tx.votingProjectComment.deleteMany({ where: { userId: id } });
      await tx.votingProject.updateMany({
        where: { initiatorId: id },
        data: { initiatorId: null },
      });
      await tx.articleComment.deleteMany({ where: { userId: id } });
      await tx.articleLike.deleteMany({ where: { userId: id } });
      await tx.article.deleteMany({ where: { authorId: id } });
      await tx.ideaProjectComment.deleteMany({ where: { userId: id } });
      await tx.ideaProjectRating.deleteMany({ where: { userId: id } });
      await tx.ideaProject.deleteMany({ where: { authorId: id } });
      await tx.photoLike.deleteMany({ where: { userId: id } });
      await tx.photoComment.deleteMany({ where: { userId: id } });
      await tx.photo.deleteMany({ where: { userId: id } });
      await tx.projectParticipant.deleteMany({ where: { userId: id } });
      await tx.developerProjectsDetails.deleteMany({
        where: { developer_UserId: id },
      });
      await tx.teamleadProjectsDetails.deleteMany({
        where: { teamlead_UserId: id },
      });
      await tx.mentorProjectsDetails.deleteMany({
        where: { mentor_UserId: id },
      });
      await tx.refreshToken.deleteMany({ where: { userId: id } });
      await tx.passwordResetTokens.deleteMany({ where: { userId: id } });

      await tx.user.delete({ where: { id } });
    });

    return { success: true, id };
  }

  // ============================================
  // ПРОЕКТЫ
  // ============================================
  async getAllProjects(filters: GetAdminProjectsDto) {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 10;
    const search = filters.search?.trim().toLowerCase() ?? '';
    const sortBy = filters.sortBy ?? 'createdAt';
    const sortOrder = filters.sortOrder ?? 'desc';

    const [projects, users, roles, participants] = await Promise.all([
      this.prisma.project.findMany(),
      this.prisma.user.findMany(),
      this.prisma.projectRequiredRole.findMany(),
      this.prisma.projectParticipant.findMany(),
    ]);

    const userMap = new Map(users.map((u) => [u.id, u]));
    const rolesByProject = new Map<string, number>();
    const participantsByProject = new Map<string, number>();

    for (const r of roles) {
      rolesByProject.set(
        r.projectId,
        (rolesByProject.get(r.projectId) ?? 0) + 1,
      );
    }
    for (const p of participants) {
      participantsByProject.set(
        p.projectId,
        (participantsByProject.get(p.projectId) ?? 0) + 1,
      );
    }

    const enriched = projects
      .map((p) => {
        const teamlead = userMap.get(p.teamleadId);
        const participantsCount = Math.max(
          Number(p.currentTeamCount ?? 0),
          participantsByProject.get(p.id) ?? 0,
        );
        return {
          id: p.id,
          name: p.name,
          description: p.description,
          area: p.area,
          status: p.status,
          pauseReason: p.pauseReason ?? null,
          techStack: Array.isArray(p.techStack) ? p.techStack : [],
          maxTeamCount: Number(p.maxTeamCount ?? 10),
          currentTeamCount: participantsCount,
          rating: Number(p.rating ?? 0),
          progress: Number(p.progress ?? 0),
          tasksTotal: Number(p.tasksTotal ?? 0),
          tasksCompleted: Number(p.tasksCompleted ?? 0),
          githubUrl: p.githubUrl,
          liveUrl: p.liveUrl ?? null,
          requiredRolesCount: rolesByProject.get(p.id) ?? 0,
          createdAt: p.createdAt,
          updatedAt: p.updatedAt,
          teamlead: teamlead
            ? {
                id: teamlead.id,
                name: teamlead.name,
                avatar: teamlead.avatar,
                email: teamlead.email,
              }
            : null,
        };
      })
      .filter((p) => {
        if (filters.status && p.status !== filters.status) return false;

        if (filters.tech && filters.tech.length > 0) {
          const stackLower = p.techStack.map((t) => t.toLowerCase());
          const hasTech = filters.tech.some((t) =>
            stackLower.includes(t.toLowerCase()),
          );
          if (!hasTech) return false;
        }

        if (search) {
          const haystack = [
            p.name,
            p.description,
            p.area,
            p.teamlead?.name ?? '',
            ...p.techStack,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(search)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortBy === 'name') {
          cmp = a.name.localeCompare(b.name, 'ru');
        } else if (sortBy === 'rating') {
          cmp = a.rating - b.rating;
        } else if (sortBy === 'progress') {
          cmp = a.progress - b.progress;
        } else {
          cmp =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        return sortOrder === 'asc' ? cmp : -cmp;
      });

    const total = enriched.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const offset = (page - 1) * limit;
    const items = enriched.slice(offset, offset + limit);

    return {
      items,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async updateProjectStatus(id: string, dto: UpdateAdminProjectStatusDto) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    const updated = await this.prisma.project.update({
      where: { id },
      data: {
        status: dto.status,
        pauseReason:
          dto.status === ProjectStatus.PAUSED
            ? dto.pauseReason?.trim() || 'Приостановлено администратором'
            : null,
        completedAt: dto.status === ProjectStatus.COMPLETED ? new Date() : null,
      },
    });

    return updated;
  }

  async deleteProject(id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    await this.prisma.$transaction(async (tx) => {
      await this.deleteProjectWithTx(tx, id);
    });

    return { success: true, id };
  }

  // ============================================
  // ВАКАНСИИ (ТРЕБУЕМЫЕ РОЛИ В ПРОЕКТАХ)
  // ============================================
  async getAllVacancies(filters: GetAdminVacanciesDto) {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 10;
    const search = filters.search?.trim().toLowerCase() ?? '';
    const sortBy = filters.sortBy ?? 'createdAt';
    const sortOrder = filters.sortOrder ?? 'desc';

    const [roles, projects, users] = await Promise.all([
      this.prisma.projectRequiredRole.findMany(),
      this.prisma.project.findMany(),
      this.prisma.user.findMany(),
    ]);

    const projectMap = new Map(projects.map((p) => [p.id, p]));
    const userMap = new Map(users.map((u) => [u.id, u]));

    const enriched = roles
      .map((role) => {
        const project = projectMap.get(role.projectId);
        const teamlead = project ? userMap.get(project.teamleadId) : null;
        const count = Number(role.count ?? 1);
        const filledCount = Number(role.filledCount ?? 0);

        return {
          id: role.id,
          position: role.position,
          level: role.level,
          techStack: Array.isArray(role.techStack) ? role.techStack : [],
          count,
          filledCount,
          isOpen: count > filledCount,
          requirements: role.requirements ?? null,
          projectId: role.projectId,
          projectName: project?.name ?? 'Проект удалён',
          projectStatus: project?.status ?? ProjectStatus.ARCHIVED,
          teamlead: teamlead
            ? {
                id: teamlead.id,
                name: teamlead.name,
                avatar: teamlead.avatar,
              }
            : null,
          createdAt: role.createdAt,
        };
      })
      .filter((v) => {
        if (filters.level && v.level !== filters.level) return false;
        if (filters.onlyOpen && !v.isOpen) return false;

        if (search) {
          const haystack = [
            v.position,
            v.projectName,
            v.requirements ?? '',
            v.teamlead?.name ?? '',
            ...v.techStack,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(search)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortBy === 'count') {
          cmp = a.count - b.count;
        } else {
          cmp =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        return sortOrder === 'asc' ? cmp : -cmp;
      });

    const total = enriched.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const offset = (page - 1) * limit;
    const items = enriched.slice(offset, offset + limit);

    return {
      items,
      total,
      page,
      limit,
      totalPages,
    };
  }

  async deleteVacancy(id: string) {
    const role = await this.prisma.projectRequiredRole.findUnique({
      where: { id },
    });
    if (!role) {
      throw new NotFoundException('Вакансия (требуемая роль) не найдена');
    }

    await this.prisma.projectRequiredRole.delete({ where: { id } });

    return { success: true, id };
  }
}

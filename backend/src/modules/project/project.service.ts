import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { PrismaService } from '../prisma/prisma.service';
import { FilterProjectsDto } from './dto/filter-projects.dto';
import { ChangeProjectStatusDto } from './dto/change-project-status.dto';
import { NotificationsService } from '../notifications/notification.service';
import {
  DeveloperProjectsDetails,
  Link,
  MentorProjectsDetails,
  Prisma,
  Project,
  TeamleadProjectsDetails,
} from '@prisma/client';
import { UserJwtType } from '../auth/user.types.ts/user.types';

@Injectable()
export class ProjectService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) {}

  async createProject(
    userId: string,
    data: CreateProjectDto,
  ): Promise<Project> {
    const result = await this.prisma.$transaction(async (tx) => {
      const activeCount = await tx.project.count({
        where: {
          teamleadId: userId,
          status: { in: ['ACTIVE', 'PAUSED'] },
        },
      });

      if (activeCount >= 3) {
        throw new BadRequestException(
          'Вы достигли лимита в 3 активных проекта. Завершите или удалите один из существующих.',
        );
      }

      const project = await tx.project.create({
        data: {
          name: data.name,
          description: data.description,
          markdownContent: data.markdownContent ?? '',
          adrContent: data.adrContent ?? '',
          techStack: data.techStack,
          status: 'ACTIVE',
          teamleadId: userId,
          githubUrl: data.githubUrl,
          liveUrl: data.liveUrl || null,
          area: data.area,
        },
      });

      await tx.projectParticipant.create({
        data: {
          projectId: project.id,
          userId: userId,
          position: 'TEAM_LEAD',
          role: 'TEAMLEAD',
          level: 'LEAD',
          joinedAt: new Date(),
        },
      });

      await tx.teamleadProjectsDetails.create({
        data: {
          teamlead_UserId: userId,
          teamlead_ProjectId: project.id,
        },
      });

      await tx.projectRequiredRole.createMany({
        data: data.requiredRoles.map((role) => ({
          projectId: project.id,
          position: role.position,
          level: role.level,
          techStack: role.techStack,
          count: role.count,
          filledCount: 0,
          requirements: role.requirements || null,
        })),
      });

      return tx.project.findUniqueOrThrow({
        where: { id: project.id },
        include: {
          participants: { include: { user: true } },
          requiredRoles: true,
          links: true,
        },
      });
    });

    return result;
  }

  async updateProject(
    projectId: string,
    userId: string,
    data: UpdateProjectDto,
  ): Promise<Project> {
    return this.prisma.$transaction(async (tx) => {
      const existingProject = await tx.project.findUnique({
        where: { id: projectId },
      });

      if (!existingProject) {
        throw new NotFoundException('Проект не найден');
      }

      if (existingProject.teamleadId !== userId) {
        throw new ForbiddenException(
          'Только тимлид может редактировать проект',
        );
      }

      const updateData: Prisma.ProjectUpdateInput = {};

      if (data.name !== undefined && data.name !== '') {
        updateData.name = data.name;
      }
      if (data.description !== undefined) {
        updateData.description = data.description;
      }
      if (data.markdownContent !== undefined) {
        updateData.markdownContent = data.markdownContent;
      }
      if (data.adrContent !== undefined) {
        updateData.adrContent = data.adrContent;
      }
      if (data.techStack !== undefined) {
        updateData.techStack = data.techStack;
      }
      if (data.githubUrl !== undefined) {
        updateData.githubUrl = data.githubUrl;
      }
      if (data.liveUrl !== undefined) {
        updateData.liveUrl = data.liveUrl ? data.liveUrl : null;
      }
      if (data.area !== undefined) {
        updateData.area = data.area;
      }

      if (Object.keys(updateData).length > 0) {
        await tx.project.update({
          where: { id: projectId },
          data: updateData,
        });
      }

      if (Array.isArray(data.requiredRoles)) {
        await tx.projectRequiredRole.deleteMany({
          where: { projectId },
        });

        if (data.requiredRoles.length > 0) {
          await tx.projectRequiredRole.createMany({
            data: data.requiredRoles.map((role) => ({
              projectId,
              position: role.position,
              level: role.level,
              techStack: role.techStack,
              count: role.count,
              filledCount: Math.max(
                0,
                Math.min(role.filledCount ?? 0, role.count),
              ),
              requirements: role.requirements || null,
            })),
          });
        }
      }

      return tx.project.findUniqueOrThrow({
        where: { id: projectId },
        include: {
          participants: {
            include: {
              user: true,
            },
          },
          requiredRoles: {
            orderBy: { createdAt: 'asc' },
          },
          links: true,
        },
      });
    });
  }

  async getUserProjects(userId: string): Promise<{
    projects: Project[];
    detailedProjects:
      | DeveloperProjectsDetails
      | TeamleadProjectsDetails
      | MentorProjectsDetails;
  }> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        teamleadProjectsDetails: { include: { project: true } },
        developerProjectsDetails: { include: { project: true } },
        mentorProjectsDetails: { include: { project: true } },
      },
    });
    if (!user) {
      throw new NotFoundException(`User with id "${userId}" not found`);
    }

    const roleDetailsMap = {
      TEAMLEAD: user.teamleadProjectsDetails,
      DEVELOPER: user.developerProjectsDetails,
      MENTOR: user.mentorProjectsDetails,
    };

    const detailedProjects = roleDetailsMap[user.role];

    const participants = await this.prisma.projectParticipant.findMany({
      where: {
        userId: userId,
      },
      include: {
        project: {
          include: {
            participants: {
              include: {
                user: true,
              },
            },
            requiredRoles: true,
            links: true,
          },
        },
      },
    });

    const projects = participants.map((p) => p.project);

    return {
      projects,
      detailedProjects,
    };
  }

  async changeProjectsStatus(
    currentTeamleadId: string,
    data: ChangeProjectStatusDto,
  ): Promise<Project> {
    return this.prisma.$transaction(async (tx) => {
      // ============================================
      // 1. Проверяем существование проекта
      // ============================================
      const project = await tx.project.findUnique({
        where: { id: data.projectId },
        include: {
          participants: {
            include: {
              user: {
                select: { id: true, name: true },
              },
            },
          },
        },
      });

      if (!project) {
        throw new NotFoundException('Проект не найден');
      }

      // ============================================
      // 2. Проверяем права (только тимлид может менять статус)
      // ============================================

      if (project.teamleadId !== currentTeamleadId) {
        throw new ForbiddenException(
          'Только тимлид может изменять статус проекта',
        );
      }

      // ============================================
      // 3. Обновляем статус проекта
      // ============================================

      const updatedProject = await tx.project.update({
        where: { id: data.projectId },
        data: {
          status: data.status,
          pauseReason: data.status === 'PAUSED' ? data.pauseReason : null,
          completedAt: data.status === 'COMPLETED' ? new Date() : null,
        },
      });

      // ============================================
      // 5. Создаем уведомления для команды
      // ============================================

      const statusMessages: Record<string, string> = {
        ACTIVE: 'активирован',
        PAUSED: 'приостановлен',
        COMPLETED: 'завершен',
        ARCHIVED: 'архивирован',
      };

      return updatedProject;
    });
  }

  async getFilteredProjects(filters: FilterProjectsDto) {
    const {
      search,
      rating,
      tech,
      projectStatus,
      id,
      page = 1,
      limit = 10,
    } = filters;

    // Если указан ID, возвращаем один проект (без пагинации)

    if (id) {
      const project = await this.prisma.project.findUnique({
        where: { id },
      });

      if (!project) {
        throw new NotFoundException(`Проект с ID ${id} не найден`);
      }

      return {
        data: project,
        total: 1,
      };
    }

    // Построение условий фильтрации
    const where: any = {};

    // Поиск по названию или описанию
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { markdownContent: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Фильтр по рейтингу
    if (rating !== undefined && rating > 0) {
      where.rating = { gte: rating };
    }

    // Фильтр по технологиям
    if (tech && tech.length > 0) {
      where.techStack = { hasSome: tech };
    }

    // Фильтр по статусу
    if (projectStatus) {
      where.status = projectStatus;
    }

    const [total, projects] = await Promise.all([
      this.prisma.project.count({ where }),
      this.prisma.project.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return {
      projects,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    };
  }

  async createProjectLink(data: {
    projectId: string;
    name: string;
    link: string;
  }): Promise<Link> {
    return await this.prisma.link.create({
      data: {
        projectId: data.projectId,
        name: data.name,
        link: data.link,
      },
    });
  }

  async deleteProjectLink(id: string): Promise<{ message: string }> {
    await this.prisma.link.delete({
      where: { id },
    });
    return { message: 'Удалено' };
  }

  async kickOutUserFromProject(
    data: { projectId: string; developerId: string; kickOutReason: string },
    currentUserId: string,
  ): Promise<{ projectId: string; kickOutReason: string }> {
    return this.prisma.$transaction(async (tx) => {
      // ============================================
      // 1. Проверяем проект
      // ============================================
      const project = await tx.project.findUnique({
        where: { id: data.projectId },
        select: {
          id: true,
          name: true,
          status: true,
          teamleadId: true,
          currentTeamCount: true,
        },
      });

      if (!project) {
        throw new NotFoundException('Проект не найден');
      }

      // ============================================
      // 2. Проверяем права
      // ============================================
      if (project.teamleadId !== currentUserId) {
        throw new ForbiddenException(
          'Только тимлид может исключать участников из проекта',
        );
      }

      if (project.status !== 'ACTIVE') {
        throw new BadRequestException(
          'Нельзя исключать участников из неактивного проекта',
        );
      }

      if (data.developerId === project.teamleadId) {
        throw new BadRequestException('Нельзя исключить тимлида проекта');
      }

      // ============================================
      // 3. Проверяем участника
      // ============================================
      const participant = await tx.projectParticipant.findUnique({
        where: {
          projectId_userId: {
            projectId: data.projectId,
            userId: data.developerId,
          },
        },
        select: {
          id: true,
          position: true,
          level: true,
          userId: true,
        },
      });

      if (!participant) {
        throw new NotFoundException(
          'Пользователь не является участником проекта',
        );
      }

      // ============================================
      // 4. Находим роль участника
      // ============================================
      const targetRole = await tx.projectRequiredRole.findFirst({
        where: {
          projectId: data.projectId,
          position: participant.position,
          level: participant.level,
        },
      });

      // ============================================
      // 5. Удаляем участника
      // ============================================
      await tx.projectParticipant.delete({
        where: {
          projectId_userId: {
            projectId: data.projectId,
            userId: data.developerId,
          },
        },
      });

      // ============================================
      // 6. Обновляем developerProjectsDetails
      // ============================================
      const details = await tx.developerProjectsDetails.findFirst({
        where: {
          developer_UserId: data.developerId,
          developer_ProjectId: data.projectId,
        },
      });

      if (details) {
        await tx.developerProjectsDetails.update({
          where: { id: details.id },
          data: {
            developer_UserStatus: 'KICKED_OUT',
          },
        });
      }

      // ============================================
      // 7.  УМЕНЬШАЕМ СЧЕТЧИК УЧАСТНИКОВ
      // ============================================
      await tx.project.update({
        where: { id: data.projectId },
        data: {
          currentTeamCount: {
            decrement: 1,
          },
        },
      });

      // 8. Уменьшаем колличество занятых ролей(возвращаем место)
      if (targetRole) {
        await tx.projectRequiredRole.update({
          where: { id: targetRole.id },
          data: {
            filledCount: {
              decrement: 1,
            },
          },
        });
      }

      // ============================================
      // 9. Создаем уведомления
      // ============================================
      await this.notificationsService.kickOutNotification(
        data.projectId,
        data.developerId,
        data.kickOutReason,
      );

      // ============================================
      // 10. Возвращаем результат
      // ============================================
      return {
        projectId: project.id,
        kickOutReason: data.kickOutReason || 'Исключен тимлидом',
      };
    });
  }

  async leaveProjectAsDeveloper(
    data: { leaveReason: string; projectId: string },
    developer: UserJwtType,
  ): Promise<{ projectId: string; leaveReason: string }> {
    //  Используем транзакцию
    return this.prisma.$transaction(async (tx) => {
      // ============================================
      // 1. Проверяем, существует ли проект
      // ============================================
      const project = await tx.project.findUnique({
        where: { id: data.projectId },
        select: {
          id: true,
          name: true,
          status: true,
          teamleadId: true,
          currentTeamCount: true,
          requiredRoles: true,
        },
      });

      if (!project) {
        throw new NotFoundException('Проект не найден');
      }

      // ============================================
      // 4. Проверяем, что исключаемый не тимлид
      // ============================================
      if (developer.id === project.teamleadId) {
        throw new BadRequestException('Нельзя исключить тимлида проекта');
      }

      // ============================================
      // 5. Проверяем, что участник существует в проекте
      // ============================================
      const participant = await tx.projectParticipant.findUnique({
        where: {
          projectId_userId: {
            projectId: data.projectId,
            userId: developer.id,
          },
        },
      });

      if (!participant) {
        throw new NotFoundException(
          'Пользователь не является участником проекта',
        );
      }

      // ============================================
      // 6. Удаляем участника
      // ============================================
      await tx.projectParticipant.delete({
        where: {
          projectId_userId: {
            projectId: data.projectId,
            userId: developer.id,
          },
        },
      });

      // ============================================
      // 6.  Обновляем developerProjectsDetails
      // ============================================

      const details = await tx.developerProjectsDetails.findFirst({
        where: {
          developer_UserId: developer.id,
          developer_ProjectId: data.projectId,
        },
      });

      if (details) {
        // Обновляем существующую запись developerProjectsDetails
        await tx.developerProjectsDetails.update({
          where: {
            id: details.id,
          },
          data: {
            developer_UserStatus: 'LEFT',
          },
        });
      }

      // ============================================
      // 7. Уменьшаем счетчик участников
      // ============================================

      await tx.project.update({
        where: { id: data.projectId },
        data: {
          currentTeamCount: {
            decrement: 1,
          },
        },
      });

      const targetRole = await tx.projectRequiredRole.findFirst({
        where: {
          projectId: data.projectId,
          position: participant.position,
          level: participant.level,
        },
      });

      // 8. Уменьшаем колличество занятых ролей  (возвращаем место)
      if (targetRole) {
        await tx.projectRequiredRole.update({
          where: { id: targetRole.id },
          data: {
            filledCount: {
              decrement: 1,
            },
          },
        });
      }

      await tx.project.update({
        where: { id: data.projectId },
        data: {
          currentTeamCount: {
            decrement: 1,
          },
        },
      });

      // ============================================
      // 9. Создаем уведомления
      // ============================================

      await this.notificationsService.leftProjectNotification(
        data.projectId,
        developer.id,
        data.leaveReason,
      );

      // ============================================
      // 10. Возвращаем результат
      // ============================================
      return {
        projectId: project.id,
        leaveReason: data.leaveReason,
      };
    });
  }

  async leaveProjectAsTeamlead(
    data: { projectId: string; leaveReason: string; newTeamleadId: string },
    currentUser: UserJwtType,
  ): Promise<{
    projectId: string;
    leaveReason: string;
    newTeamleadId: string;
  }> {
    const { projectId, leaveReason, newTeamleadId } = data;

    // 1. Проверяем, что текущий пользователь — тимлид этого проекта
    const currentDetails = await this.prisma.teamleadProjectsDetails.findFirst({
      where: {
        teamlead_ProjectId: projectId,
        teamlead_UserId: currentUser.id,
      },
      include: {
        project: {
          select: { id: true, name: true, teamleadId: true },
        },
        user: { select: { id: true, name: true, role: true } },
      },
    });

    if (!currentDetails) {
      throw new NotFoundException(
        'Детали тимлида для этого проекта не найдены',
      );
    }

    if (currentDetails.teamlead_UserId !== currentUser.id) {
      throw new ForbiddenException('Вы не являетесь тимлидом этого проекта');
    }

    if (currentDetails.project.teamleadId !== currentUser.id) {
      throw new ForbiddenException(
        'Только инициатор-тимлид может передать проект',
      );
    }

    // 2. Нельзя передать самому себе
    if (newTeamleadId === currentUser.id) {
      throw new BadRequestException('Нельзя передать проект самому себе');
    }

    // 3. Проверяем, что новый тимлид существует, имеет роль TEAMLEAD и не в проекте
    const newTeamlead = await this.prisma.user.findUnique({
      where: { id: newTeamleadId },
      select: { id: true, name: true, role: true },
    });

    if (!newTeamlead) {
      throw new NotFoundException('Новый тимлид не найден');
    }

    if (newTeamlead.role !== 'TEAMLEAD') {
      throw new BadRequestException('Пользователь должен иметь роль TEAMLEAD');
    }

    // 4. Транзакция: передача прав, обновление деталей, обновление участников
    await this.prisma.$transaction(async (tx) => {
      // 4.3. Обновляем проект — меняем инициатора (тимлида-создателя)
      await tx.project.update({
        where: { id: projectId },
        data: {
          teamleadId: newTeamleadId,
        },
      });

      //  удаляем старого тимлида из участников (projectParticipant)
      await tx.projectParticipant.delete({
        where: {
          projectId_userId: {
            projectId: projectId,
            userId: currentUser.id,
          },
        },
      });

      // Создаём участие нового тимлида
      await tx.projectParticipant.create({
        data: {
          projectId: projectId,
          userId: newTeamleadId,
          position: 'TEAM_LEAD',
          role: 'TEAMLEAD',
          level: 'LEAD',
          joinedAt: new Date(),
        },
      });

      //  обновляем статус старого тимлида (c сохраненением его текущей истории) (TeamleadProjectsDetails)
      await tx.teamleadProjectsDetails.update({
        where: { id: currentDetails.id },
        data: {
          teamlead_ProjectStatus: 'LEFT',
        },
      });

      //  Создаём детали нового тимлида (TeamleadProjectsDetails)
      await tx.teamleadProjectsDetails.create({
        data: {
          teamlead_UserId: newTeamleadId,
          teamlead_ProjectId: projectId,
        },
      });
    });

    // 5. Уведомление новому тимлиду
    await this.notificationsService.create({
      receiverId: newTeamleadId,
      senderId: currentUser.id,
      type: 'PROJECT_TRANSFERRED',
      category: 'PROJECT',
      priority: 'HIGH',
      message: `Вам передан проект "${currentDetails.project.name}". Причина: ${
        leaveReason || '—'
      }`,
    });

    // 6. Уведомление старому тимлиду (подтверждение)
    await this.notificationsService.create({
      receiverId: currentUser.id,
      senderId: currentUser.id,
      type: 'PROJECT_TRANSFERRED_CONFIRMED',
      category: 'PROJECT',
      priority: 'NORMAL',
      message: `Вы передали проект "${currentDetails.project.name}" тимлиду ${newTeamlead.name}.`,
    });

    return {
      projectId,
      leaveReason,
      newTeamleadId,
    };
  }

  async teamleadSetRatingForDeveloper(data: {
    userId: string;
    teamleadId: string;
    projectId: string;
    criteria: DeveloperRatingCriteria;
    teamleadReview: string;
  }) {
    const { userId, teamleadId, projectId, criteria, teamleadReview } = data;

    // 1. Получаем проект и проверяем права тимлида
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      include: {
        participants: true,
      },
    });

    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    if (project.teamleadId !== teamleadId) {
      throw new ForbiddenException(
        'Только тимлид проекта может выставлять оценку',
      );
    }

    // 2. Агрегируем метрики по задачам разработчика
    const tasksAssigned = await this.prisma.task.count({
      where: { projectId, assigneeId: userId },
    });

    const tasksCompleted = await this.prisma.task.count({
      where: { projectId, assigneeId: userId, status: 'COMPLETED' },
    });

    const tasksOverdue = await this.prisma.task.count({
      where: { projectId, assigneeId: userId, isOverdue: true },
    });

    const taskCompletionPercentage =
      tasksAssigned > 0
        ? Math.round((tasksCompleted / tasksAssigned) * 100)
        : 0;

    // 3. Сохраняем или обновляем финальную карточку детализации
    return await this.prisma.developerProjectsDetails.upsert({
      where: {
        developer_ProjectId_developer_UserId: {
          developer_ProjectId: projectId,
          developer_UserId: userId,
        },
      },
      // Если запись уже создавалась (например, при выходе из проекта или промежуточно)
      update: {
        // Оценки Тимлида
        developer_Technical: criteria.technical,
        developer_Motivation: criteria.motivation,
        developer_Learning: criteria.learning,
        developer_Independence: criteria.independence,
        developer_Responsibility: criteria.responsibility,
        developer_Teamwork: criteria.teamwork,
        developer_CodeQualityScore: criteria.codeQualityScore,
        developer_ProblemSolving: criteria.problemSolving,
        developer_Communication: criteria.communication,
        developer_TeamleadReview: teamleadReview,
        developer_UserStatus: 'COMPLETED',
        developer_ProjectStatus: 'COMPLETED',
        // Обновляем метрики на момент оценки
        developer_TasksAssigned: tasksAssigned,
        developer_TasksCompleted: tasksCompleted,
        developer_TasksOverdue: tasksOverdue,
        developer_TaskCompletionPercentage: taskCompletionPercentage,
        developer_ProjectCompletedAt: new Date(),
      },
      // Если создаем запись впервые
      create: {
        developer_ProjectId: projectId,
        developer_UserId: userId,
        developer_UserStatus: 'COMPLETED',
        developer_ProjectStatus: 'COMPLETED',
        // Снапшот данных проекта
        developer_ProjectName: project.name,
        developer_ProjectDescription: project.description,
        developer_TeamSize: project.currentTeamCount,
        developer_GithubRepo: project.githubUrl,
        developer_ProjectTechStack: project.techStack,
        developer_ProjectCreatedAt: project.createdAt,
        developer_ProjectCompletedAt: new Date(),

        // Метрики
        developer_TasksAssigned: tasksAssigned,
        developer_TasksCompleted: tasksCompleted,
        developer_TasksOverdue: tasksOverdue,
        developer_TaskCompletionPercentage: taskCompletionPercentage,

        // Оценки Тимлида
        developer_Technical: criteria.technical,
        developer_Motivation: criteria.motivation,
        developer_Learning: criteria.learning,
        developer_Independence: criteria.independence,
        developer_Responsibility: criteria.responsibility,
        developer_Teamwork: criteria.teamwork,
        developer_CodeQualityScore: criteria.codeQualityScore,
        developer_ProblemSolving: criteria.problemSolving,
        developer_Communication: criteria.communication,
        developer_TeamleadReview: teamleadReview,
      },
    });
  }

  async getProjectById(projectId: string): Promise<Project | null> {
    const project = await this.prisma.project.findUnique({
      where: {
        id: projectId,
      },
      include: {
        participants: {
          include: {
            user: true,
          },
        },
        requiredRoles: {
          orderBy: { createdAt: 'asc' },
        },
        links: true,
      },
    });
    if (!project) {
      throw new NotFoundException('Проект не найден');
    }
    return project;
  }

  // ============================================
  // ПОЛУЧИТЬ ПРОЕКТ ПО ID (из любой из 3 таблиц)
  // ============================================
  async getDetailedProjectById(projectId: string): Promise<{
    type: 'DEVELOPER' | 'MENTOR' | 'TEAMLEAD';
    project: Project;
    details:
      | TeamleadProjectsDetails
      | DeveloperProjectsDetails
      | MentorProjectsDetails;
  }> {
    // 1. Проверяем, что проект существует
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      include: {
        participants: {
          include: {
            user: true,
          },
        },
        requiredRoles: true,
      },
    });

    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    // 2. Ищем в трёх таблицах параллельно
    const [teamleadDetails, developerDetails, mentorDetails] =
      await Promise.all([
        this.prisma.teamleadProjectsDetails.findFirst({
          where: { teamlead_ProjectId: projectId },
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        }),
        this.prisma.developerProjectsDetails.findFirst({
          where: { developer_ProjectId: projectId },
          include: {
            developer_User: {
              select: { id: true, name: true, avatar: true },
            },
          },
        }),
        this.prisma.mentorProjectsDetails.findFirst({
          where: { mentor_ProjectId: projectId },
          include: {
            mentor_User: {
              select: { id: true, name: true, avatar: true },
            },
          },
        }),
      ]);

    // 3. Определяем, какая запись найдена
    if (teamleadDetails) {
      return {
        type: 'TEAMLEAD' as const,
        project,
        details: teamleadDetails,
      };
    }

    if (developerDetails) {
      return {
        type: 'DEVELOPER' as const,
        project,
        details: developerDetails,
      };
    }

    if (mentorDetails) {
      return {
        type: 'MENTOR' as const,
        project,
        details: mentorDetails,
      };
    }

    // 4. Проект есть, но деталей нет
    throw new NotFoundException('Детали проекта не найдены');
  }
}

export interface DeveloperRatingCriteria {
  technical: number;
  motivation: number;
  learning: number;
  independence: number;
  responsibility: number;
  teamwork: number;
  codeQualityScore: number;
  problemSolving: number;
  communication: number;
}
import {
  BadRequestException,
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
  Notification,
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
      // Создаем проект
      const project = await tx.project.create({
        data: {
          name: data.name,
          description: data.description,
          techStack: data.techStack,
          status: 'ACTIVE',
          teamleadCreatorId: userId,
          githubUrl: data.githubUrl,
          area: data.area,
          requiredRoles: JSON.parse(JSON.stringify(data.requiredRoles)),
        },
      });

      //  добавляем себя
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
          teamlead_ProjectName: project.name,
          teamlead_ProjectDescription: project.description,
          teamlead_ProjectGitHubUrl: project.githubUrl,
        },
      });

      return project;
    });

    return result;
  }

  async updateProject(
    projectId: string,
    data: UpdateProjectDto,
  ): Promise<Project> {
    const project = await this.prisma.project.update({
      where: { id: projectId },
      data: {
        name: data.name,
        description: data.description,
        techStack: data.techStack,
        status: 'ACTIVE',
        githubUrl: data.githubUrl,
        area: data.area,
      },
    });
    return project;
  }

  async getCurrentUserProjects(userId: string): Promise<{
    projects: Project[];
    detailedProjects:
      | DeveloperProjectsDetails
      | TeamleadProjectsDetails
      | MentorProjectsDetails;
  }> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        teamleadProjectsDetails: true,
        developerProjectsDetails: true,
        mentorProjectsDetails: true,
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

      if (project.teamleadCreatorId !== currentTeamleadId) {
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
      // 4. Получаем участников для уведомлений (исключая тимлида)
      // ============================================

      const teamMembers = project.participants.filter(
        (p) => p.userId !== currentTeamleadId,
      );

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

  // projects.service.ts
  async getFilteredProjects(filters: FilterProjectsDto) {
    const {
      search,
      rating,
      tech,
      projectStatus,
      level,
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

    //  Считаем общее количество проектов (для пагинации)
    const total = await this.prisma.project.count({ where });

    //  Получаем проекты с пагинацией
    const projects = await this.prisma.project.findMany({
      where,
      orderBy: { createdAt: 'desc' },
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

  async findById(id: string): Promise<Project> {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        participants: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    // const { participants, ...projectData } = project;
    // const users = participants.map((p) => p.user);

    return project;
  }

  async removeProject(id: number) {
    return `This action removes a #${id} project`;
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
          teamleadCreatorId: true,
          currentTeamCount: true,
          requiredRoles: true,
        },
      });

      if (!project) {
        throw new NotFoundException('Проект не найден');
      }

      // ============================================
      // 2. Проверяем, что текущий пользователь — тимлид
      // ============================================
      if (project.teamleadCreatorId !== currentUserId) {
        throw new ForbiddenException(
          'Только тимлид может исключать участников из проекта',
        );
      }

      // ============================================
      // 3. Проверяем, что проект активен
      // ============================================
      if (project.status !== 'ACTIVE') {
        throw new BadRequestException(
          'Нельзя исключать участников из неактивного проекта',
        );
      }

      // ============================================
      // 4. Проверяем, что исключаемый не тимлид
      // ============================================
      if (data.developerId === project.teamleadCreatorId) {
        throw new BadRequestException('Нельзя исключить тимлида проекта');
      }

      // ============================================
      // 5. Проверяем, что участник существует в проекте
      // ============================================
      const participant = await tx.projectParticipant.findUnique({
        where: {
          projectId_userId: {
            projectId: data.projectId,
            userId: data.developerId,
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
            userId: data.developerId,
          },
        },
      });

      // ============================================
      // 6.  Обновляем developerProjectsDetails
      // ============================================

      const details = await tx.developerProjectsDetails.findFirst({
        where: {
          developer_UserId: data.developerId,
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
            developer_UserStatus: 'KICKED_OUT',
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

      // ============================================
      // 8. Уменьшаем requiredRoles
      // ============================================
      const currentRoles = project.requiredRoles as {
        id: string;
        role: string;
        level: string;
        techStack: string[];
        count: number;
        requirements: string;
      }[];

      const updatedRoles = currentRoles.map((item) => {
        return {
          ...item,
          count: Math.max(0, item.count + 1),
        };
      });

      await tx.project.update({
        where: { id: data.projectId },
        data: {
          requiredRoles: updatedRoles as any,
        },
      });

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

  async leftProject(
    data: { leftReason: string; projectId: string },
    developer: UserJwtType,
  ): Promise<{ projectId: string; leftReason: string }> {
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
          teamleadCreatorId: true,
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
      if (developer.id === project.teamleadCreatorId) {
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
            developer_UserStatus: 'KICKED_OUT',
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

      // ============================================
      // 8. Уменьшаем requiredRoles
      // ============================================
      const currentRoles = project.requiredRoles as {
        id: string;
        role: string;
        level: string;
        techStack: string[];
        count: number;
        requirements: string;
      }[];

      const updatedRoles = currentRoles.map((item) => {
        return {
          ...item,
          count: Math.max(0, item.count + 1),
        };
      });

      await tx.project.update({
        where: { id: data.projectId },
        data: {
          requiredRoles: updatedRoles as any,
        },
      });

      // ============================================
      // 9. Создаем уведомления
      // ============================================

      await this.notificationsService.leftProjectNotification(
        data.projectId,
        developer.id,
        data.leftReason,
      );

      // ============================================
      // 10. Возвращаем результат
      // ============================================
      return {
        projectId: project.id,
        leftReason: data.leftReason,
      };
    });
  }
}

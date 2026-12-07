import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  Notification,
  Prisma,
  User,
  UserExperience,
  UserRole,
} from '@prisma/client';
import { UserFiltersDto } from './dto/user-filters.dto';

import { CreateRatingDto } from './dto/developer-rating-dto';
import { UserUpdateDto } from './dto/update-profile.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { CreateExperienceDto } from './dto/create-experience.dto';

// user/user.service.ts
@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getFilteredUsers(filters: UserFiltersDto): Promise<{
    users: User[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const {
      search,
      rating,
      role,
      tech,
      id,
      page = 1, //  с дефолтом 1
      limit = 10, //  limit с дефолтом 10
    } = filters;

    const where: any = {};

    // Фильтр по ID (если указан, возвращаем только одного пользователя)
    if (id) {
      where.id = id;
    }

    // Поиск по имени
    if (search) {
      where.name = { contains: search, mode: 'insensitive' };
    }

    // Фильтр по рейтингу
    if (rating && rating > 0) {
      where.rating = { gte: rating };
    }

    // Фильтр по роли
    if (role) {
      where.role = role;
    }

    // Фильтр по технологиям
    if (tech && tech.length > 0) {
      where.techStack = { hasSome: tech };
    }

    // ✅ Считаем общее количество (для пагинации)
    const total = await this.prisma.user.count({ where });

    // ✅ Получаем пользователей с пагинацией
    const users = await this.prisma.user.findMany({
      where,
      orderBy: { rating: 'desc' },
      skip: (page - 1) * limit, // 👈 Пропускаем записи
      take: limit, // 👈 Берем только limit записей
    });

    return {
      users,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    };
  }

  async findByRole(role: UserRole) {
    return this.prisma.user.findMany({
      where: { id: role },
    });
  }

  async findById(id: string, includeUnpublishedArticles = false) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        teamleadProjectsDetails: {
          include: { project: true },
        },
        developerProjectsDetails: {
          include: { project: true },
        },
        mentorProjectsDetails: {
          include: { project: true },
        },
        userExperience: {
          orderBy: [{ isCurrent: 'desc' }, { startDate: 'desc' }],
        },
        personalProjects: {
          orderBy: { createdAt: 'desc' },
        },
        photos: {
          select: {
            id: true,
            url: true,
            discription: true,
            userId: true,
            createdAt: true,
            updatedAt: true,
            likes: true,
            comments: true,
          },
          orderBy: { createdAt: 'desc' },
        },
        articles: {
          orderBy: { createdAt: 'desc' },
        },
        userYoutubeVideo: {
          orderBy: { createdAt: 'desc' },
        },
        ideaProjects:{
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) {
      throw new NotFoundException(`User with id "${id}" not found`);
    }

    const userAny = user as Record<string, any>;

    // Гарантируем заполнение связей в том числе в in-memory mock-режиме Prisma
    const [
      teamleadProjectsDetails,
      developerProjectsDetails,
      mentorProjectsDetails,
      userExperience,
      personalProject,
      photos,
      participants,
      articlesCount,
    ] = await Promise.all([
      Array.isArray(userAny.teamleadProjectsDetails) &&
      userAny.teamleadProjectsDetails.length > 0
        ? Promise.resolve(userAny.teamleadProjectsDetails)
        : this.prisma.teamleadProjectsDetails.findMany({
            where: { teamlead_UserId: id },
            include: { project: true },
            orderBy: { teamlead_ProjectCreatedAt: 'desc' },
          }),
      Array.isArray(userAny.developerProjectsDetails) &&
      userAny.developerProjectsDetails.length > 0
        ? Promise.resolve(userAny.developerProjectsDetails)
        : this.prisma.developerProjectsDetails.findMany({
            where: { developer_UserId: id },
            include: { project: true },
            orderBy: { developer_ProjectCreatedAt: 'desc' },
          }),
      Array.isArray(userAny.mentorProjectsDetails) &&
      userAny.mentorProjectsDetails.length > 0
        ? Promise.resolve(userAny.mentorProjectsDetails)
        : this.prisma.mentorProjectsDetails.findMany({
            where: { mentor_UserId: id },
            include: { project: true },
            orderBy: { mentor_CreatedAt: 'desc' },
          }),
      Array.isArray(userAny.userExperience) && userAny.userExperience.length > 0
        ? Promise.resolve(userAny.userExperience)
        : this.prisma.userExperience.findMany({
            where: { userId: id },
            orderBy: [{ isCurrent: 'desc' }, { startDate: 'desc' }],
          }),
      Array.isArray(userAny.personalProject) &&
      userAny.personalProject.length > 0
        ? Promise.resolve(userAny.personalProject)
        : this.prisma.personalProject.findMany({
            where: { userId: id },
            orderBy: { createdAt: 'desc' },
          }),
      Array.isArray(userAny.photos) && userAny.photos.length > 0
        ? Promise.resolve(userAny.photos)
        : this.prisma.photo.findMany({
            where: { userId: id },
            orderBy: { createdAt: 'desc' },
          }),
      Array.isArray(userAny.projectParticipants) &&
      userAny.projectParticipants.length > 0
        ? Promise.resolve(userAny.projectParticipants)
        : this.prisma.projectParticipant.findMany({
            where: { userId: id },
            include: { project: true },
          }),
      this.prisma.article.count({
        where: includeUnpublishedArticles
          ? { authorId: id }
          : { authorId: id, isPublished: true },
      }),
    ]);

    const projectsMap = new Map<string, any>();
    for (const p of participants || []) {
      if (p?.project?.id) {
        projectsMap.set(p.project.id, p.project);
      }
    }

    const { passwordHash, projectParticipants, ...userWithoutSensitiveData } =
      userAny;

    return {
      ...userWithoutSensitiveData,
      teamleadProjectsDetails: teamleadProjectsDetails ?? [],
      developerProjectsDetails: developerProjectsDetails ?? [],
      mentorProjectsDetails: mentorProjectsDetails ?? [],
      userExperience: userExperience ?? [],
      personalProject: personalProject ?? [],
      photos: photos ?? [],
      projects: Array.from(projectsMap.values()),
      articlesCount: articlesCount ?? 0,
    } as Omit<User, 'passwordHash'> & {
      teamleadProjectsDetails: any[];
      developerProjectsDetails: any[];
      mentorProjectsDetails: any[];
      userExperience: UserExperience[];
      personalProject: any[];
      photos: any[];
      projects: any[];
      articlesCount: number;
    };
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findByName(name: string, role?: UserRole) {
    // 1. Ищем пользователя по имени (частичное совпадение)
    const where: Prisma.UserWhereInput = {
      name: {
        contains: name,
        mode: 'insensitive',
      },
    };

    if (role) {
      where.role = role;
    }
    const users = await this.prisma.user.findMany({
      where,
    });

    // 2. Если ничего не найдено — ошибка
    if (users.length === 0) {
      throw new NotFoundException(`Пользователь с именем "${name}" не найден`);
    }

    // 3. Возвращаем список найденных

    return users;
  }

  async updateProfile(
    userId: string,
    updateProfileDto: UserUpdateDto,
  ): Promise<Omit<User, 'passwordHash'>> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    const updatedUser = await this.prisma.user.update({
      where: { id: user.id },
      data: {
        name: updateProfileDto.name,
        avatar: updateProfileDto.avatar,
        bio: updateProfileDto.bio,
        location: updateProfileDto.location,
        experience: updateProfileDto.experience,
        techStack: updateProfileDto.techStack,
        level: updateProfileDto.level,
        github: updateProfileDto.github,
        role: updateProfileDto.role,
        education: updateProfileDto.education,
        age: updateProfileDto.age,
        myWebSite: updateProfileDto.myWebSite,
        specialization: updateProfileDto.specialization,
        languages: updateProfileDto.languages,
      },
    });
    const { passwordHash, ...safeUser } = updatedUser;
    return safeUser;
  }

  async uploadAvatar(userId: string, avatarUrl: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    return this.prisma.user.update({
      where: { id: userId },
      data: { avatar: avatarUrl },
    });
  }

  async getNotifications(currrentUserId: string): Promise<Notification[]> {
    const user = await this.prisma.user.findUnique({
      where: { id: currrentUserId },
      include: {
        receivedNotifications: true,
      },
    });
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }
    return user.receivedNotifications;
  }

  async deleteAccount(userId: string): Promise<void> {
    // Проверяем, существует ли пользователь
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    // Полное удаление через транзакцию
    await this.prisma.$transaction(async (tx) => {
      // ============================================
      // 1. Удаляем связанные данные (где пользователь — автор)
      // ============================================

      // 1.1 Уведомления (отправленные и полученные)
      await tx.notification.deleteMany({
        where: {
          OR: [{ senderId: userId }, { receiverId: userId }],
        },
      });

      // 1.2 Заявки на вступление (отправленные и полученные)
      await tx.joinRequest.deleteMany({
        where: {
          OR: [{ senderId: userId }, { receiverId: userId }],
        },
      });

      // 1.3 Приглашения (отправленные и полученные)
      await tx.joinInvitation.deleteMany({
        where: {
          OR: [{ senderId: userId }, { receiverId: userId }],
        },
      });

      // 1.4 Сообщения в проектах
      await tx.projectMessage.deleteMany({
        where: { authorId: userId },
      });

      // 1.5 Сообщения в задачах
      await tx.taskMessage.deleteMany({
        where: { authorId: userId },
      });

      // 1.6 Комментарии к задачам
      await tx.taskComment.deleteMany({
        where: { authorId: userId },
      });

      // 1.7 Заявки на вакансии
      await tx.vacancyApplication.deleteMany({
        where: { candidateId: userId },
      });

      // 1.8 Голосования (созданные и полученные)
      await tx.votes.deleteMany({
        where: {
          OR: [{ userId: userId }, { userId: userId }],
        },
      });

      // 1.9 Фото и связанные данные
      const photos = await tx.photo.findMany({
        where: { userId: userId },
        select: { id: true },
      });

      const photoIds = photos.map((p) => p.id);

      if (photoIds.length > 0) {
        // Удаляем лайки к фото
        await tx.photoLike.deleteMany({
          where: { photoId: { in: photoIds } },
        });

        // Удаляем комментарии к фото
        await tx.photoComment.deleteMany({
          where: { photoId: { in: photoIds } },
        });

        // Удаляем сами фото
        await tx.photo.deleteMany({
          where: { userId: userId },
        });
      }

      // 1.10 Лайки к фото (которые поставил пользователь)
      await tx.photoLike.deleteMany({
        where: { userId: userId },
      });

      // 1.11 Комментарии к фото (которые оставил пользователь)
      await tx.photoComment.deleteMany({
        where: { userId: userId },
      });

      // ============================================
      // 2. Связи с проектами (участие, создание, менторство)
      // ============================================

      // 2.1 Участие в проектах (разработчик)
      await tx.projectParticipant.deleteMany({
        where: { userId: userId },
      });

      // 2.2 Детали разработчика
      await tx.developerProjectsDetails.deleteMany({
        where: { developer_UserId: userId },
      });

      // 2.3 Детали тимлида
      await tx.teamleadProjectsDetails.deleteMany({
        where: { teamlead_UserId: userId },
      });

      // 2.4 Детали ментора
      await tx.mentorProjectsDetails.deleteMany({
        where: { mentor_UserId: userId },
      });

      // 2.5 Проекты, где пользователь является тимлидом
      const teamleadProjects = await tx.project.findMany({
        where: { teamleadId: userId },
        select: { id: true },
      });

      const teamleadProjectIds = teamleadProjects.map((p) => p.id);

      if (teamleadProjectIds.length > 0) {
        // Удаляем участников этих проектов
        await tx.projectParticipant.deleteMany({
          where: { projectId: { in: teamleadProjectIds } },
        });

        // Удаляем детали тимлидов для этих проектов
        await tx.teamleadProjectsDetails.deleteMany({
          where: { teamlead_ProjectId: { in: teamleadProjectIds } },
        });

        // Удаляем сами проекты (каскадное удаление)
        await tx.project.deleteMany({
          where: { id: { in: teamleadProjectIds } },
        });
      }

      // ============================================
      // 3. Токены обновления
      // ============================================
      await tx.refreshToken.deleteMany({
        where: { userId: userId },
      });

      // ============================================
      // 4. Токены сброса пароля
      // ============================================
      await tx.passwordResetTokens.deleteMany({
        where: { userId: userId },
      });

      // ============================================
      // 5. Удаляем самого пользователя
      // ============================================
      await tx.user.delete({
        where: { id: userId },
      });
    });
  }

  async canDeleteAccount(
    userId: string,
  ): Promise<{ canDelete: boolean; reason?: string }> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        teamleadProjectsDetails: {
          select: { teamlead_ProjectId: true },
        },
        mentorProjectsDetails: {
          select: { mentor_ProjectId: true },
        },
        projectParticipants: {
          select: { projectId: true },
        },
      },
    });

    if (!user) {
      return { canDelete: false, reason: 'Пользователь не найден' };
    }

    if (user.teamleadProjectsDetails.length > 0) {
      return {
        canDelete: false,
        reason: 'Вы являетесь тимлидом активных проектов',
      };
    }

    if (user.mentorProjectsDetails.length > 0) {
      return {
        canDelete: false,
        reason: 'Вы являетесь ментором активных проектов',
      };
    }

    return { canDelete: true };
  }

  // experince
  // ============================================
  // ДОБАВИТЬ ОПЫТ
  // ============================================
  async createExperience(userId: string, dto: CreateExperienceDto) {
    // Если добавляем текущую работу — снимаем флаг с других
    if (dto.isCurrent) {
      await this.prisma.userExperience.updateMany({
        where: { userId, isCurrent: true },
        data: { isCurrent: false, endDate: new Date() },
      });
    }

    return this.prisma.userExperience.create({
      data: {
        userId,
        companyName: dto.companyName,
        companyLogo: dto.companyLogo,
        companyUrl: dto.companyUrl,
        position: dto.position,
        location: dto.location,
        startDate: new Date(dto.startDate),
        endDate: dto.endDate ? new Date(dto.endDate) : null,
        isCurrent: dto.isCurrent ?? false,
        description: dto.description,
        techStack: dto.techStack ?? [],
      },
    });
  }

  async updateExperience(
    experienceId: string,
    userId: string,
    dto: UpdateExperienceDto,
  ) {
    const experience = await this.prisma.userExperience.findUnique({
      where: { id: experienceId },
    });

    if (!experience) {
      throw new NotFoundException('Запись не найдена');
    }

    if (experience.userId !== userId) {
      throw new ForbiddenException('Нет доступа к этой записи');
    }

    // Если делаем текущей — снимаем флаг с других
    if (dto.isCurrent) {
      await this.prisma.userExperience.updateMany({
        where: { userId, isCurrent: true, id: { not: experienceId } },
        data: { isCurrent: false, endDate: new Date() },
      });
    }

    return await this.prisma.userExperience.update({
      where: { id: experienceId },
      data: {
        companyName: dto.companyName,
        companyLogo: dto.companyLogo,
        companyUrl: dto.companyUrl,
        position: dto.position,
        location: dto.location,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        isCurrent: dto.isCurrent,
        description: dto.description,
        techStack: dto.techStack,
      },
    });
  }

  async deleteExperience(experienceId: string, userId: string) {
    const experience = await this.prisma.userExperience.findUnique({
      where: { id: experienceId },
    });

    if (!experience) {
      throw new NotFoundException('Запись не найдена');
    }

    if (experience.userId !== userId) {
      throw new ForbiddenException('Нет доступа к этой записи');
    }

    await this.prisma.userExperience.delete({
      where: { id: experienceId },
    });

    return { success: true };
  }

  async getExperience(userId: string): Promise<UserExperience[]> {
    return await this.prisma.userExperience.findMany({
      where: {
        userId,
      },
      orderBy: [{ isCurrent: 'desc' }, { startDate: 'desc' }],
    });
  }
}

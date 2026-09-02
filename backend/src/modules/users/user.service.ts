import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Notification, User, UserRole } from '@prisma/client';
import { UserFiltersDto } from './dto/user-filters.dto';

import { CreateRatingDto } from './dto/developer-rating-dto';
import { UserUpdateDto } from './dto/update-profile.dto';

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

  async findById(id: string): Promise<Omit<User, 'passwordHash'>> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        teamleadProjectsDetails: true,
        developerProjectsDetails: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`User with id "${id}" not found`);
    }

    // Исключаем ненужные поля
    const { passwordHash, ...userWithoutSensitiveData } = user;

    return userWithoutSensitiveData;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async TeamleadSetRatingForDeveloper(data: CreateRatingDto) {}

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

    const updatedUser = this.prisma.user.update({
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
    return updatedUser;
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

}
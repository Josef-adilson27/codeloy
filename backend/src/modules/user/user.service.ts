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
import {
  USER_SPECIALTY_OPTIONS,
  UserFiltersDto,
  type UserSortOrder,
  type UserSpecialtyFilter,
} from './dto/user-filters.dto';

import { CreateRatingDto } from './dto/developer-rating-dto';
import { UserUpdateDto } from './dto/update-profile.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { CreateExperienceDto } from './dto/create-experience.dto';

const FRONTEND_KEYWORDS = [
  'frontend',
  'front-end',
  'фронтенд',
  'верстальщик',
  'react',
  'next.js',
  'nextjs',
  'vue',
  'nuxt',
  'angular',
  'svelte',
  'tailwind',
  'sass',
  'scss',
  'html',
  'css',
  'redux',
  'zustand',
];

const BACKEND_KEYWORDS = [
  'backend',
  'back-end',
  'бэкенд',
  'бэкэнд',
  'node.js',
  'nodejs',
  'nestjs',
  'express',
  'django',
  'fastapi',
  'flask',
  'spring',
  'java',
  'golang',
  'go',
  'rust',
  'c#',
  '.net',
  'asp.net',
  'php',
  'laravel',
  'symfony',
  'ruby',
  'rails',
  'postgresql',
  'postgres',
  'mysql',
  'mongodb',
  'redis',
  'graphql',
  'grpc',
  'prisma',
];

const SPECIALTY_KEYWORDS: Record<
  Exclude<UserSpecialtyFilter, 'ALL' | 'FULLSTACK'>,
  string[]
> = {
  FRONTEND: FRONTEND_KEYWORDS,
  BACKEND: BACKEND_KEYWORDS,
  MOBILE: [
    'mobile',
    'мобильн',
    'ios',
    'android',
    'react native',
    'flutter',
    'dart',
    'swift',
    'kotlin',
    'swiftui',
  ],
  DEVOPS: [
    'devops',
    'sre',
    'cloud',
    'инфраструктур',
    'docker',
    'kubernetes',
    'k8s',
    'terraform',
    'ansible',
    'ci/cd',
    'aws',
    'gcp',
    'azure',
    'linux',
    'nginx',
  ],
  QA: [
    'qa',
    'тестиров',
    'quality assurance',
    'test',
    'playwright',
    'cypress',
    'selenium',
    'jest',
    'vitest',
    'автотест',
  ],
  DESIGN: [
    'design',
    'дизайн',
    'ui/ux',
    'ux/ui',
    'product designer',
    'ui designer',
    'ux designer',
    'figma',
    'sketch',
    'framer',
  ],
  DATA: [
    'data',
    'ml',
    'ai',
    'machine learning',
    'deep learning',
    'analytics',
    'аналитик',
    'data scientist',
    'data engineer',
    'python',
    'pytorch',
    'tensorflow',
    'pandas',
    'numpy',
    'spark',
    'etl',
  ],
};

type KeywordMatcher = (text: string) => boolean;

const compileKeywordMatcher = (keywords: string[]): KeywordMatcher => {
  const plain: string[] = [];
  const boundaries: RegExp[] = [];
  for (const kw of keywords) {
    if (kw.length <= 2) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      boundaries.push(
        new RegExp(`(^|[^a-zа-яё0-9])${escaped}([^a-zа-яё0-9]|$)`, 'i'),
      );
    } else {
      plain.push(kw);
    }
  }
  return (text: string) =>
    plain.some((kw) => text.includes(kw)) ||
    boundaries.some((re) => re.test(text));
};

const MATCHERS = {
  FRONTEND: compileKeywordMatcher(SPECIALTY_KEYWORDS.FRONTEND),
  BACKEND: compileKeywordMatcher(SPECIALTY_KEYWORDS.BACKEND),
  MOBILE: compileKeywordMatcher(SPECIALTY_KEYWORDS.MOBILE),
  DEVOPS: compileKeywordMatcher(SPECIALTY_KEYWORDS.DEVOPS),
  QA: compileKeywordMatcher(SPECIALTY_KEYWORDS.QA),
  DESIGN: compileKeywordMatcher(SPECIALTY_KEYWORDS.DESIGN),
  DATA: compileKeywordMatcher(SPECIALTY_KEYWORDS.DATA),
};

const FULLSTACK_EXPLICIT = [
  'fullstack',
  'full-stack',
  'full stack',
  'фуллстек',
  'фулстек',
];

const matchesDeveloperSpecialty = (
  user: {
    specialization?: string | null;
    bio?: string | null;
    techStack?: string[];
  },
  specialty: UserSpecialtyFilter,
): boolean => {
  if (specialty === 'ALL') return true;
  const stack = Array.isArray(user.techStack) ? user.techStack.join(' ') : '';
  const text =
    `${user.specialization ?? ''} ${user.bio ?? ''} ${stack}`.toLowerCase();
  if (!text.trim()) return false;

  if (specialty === 'FULLSTACK') {
    if (FULLSTACK_EXPLICIT.some((kw) => text.includes(kw))) return true;
    return MATCHERS.FRONTEND(text) && MATCHERS.BACKEND(text);
  }

  return MATCHERS[specialty](text);
};

const USER_PUBLIC_LIST_SELECT = {
  id: true,
  name: true,
  avatar: true,
  role: true,
  level: true,
  rating: true,
  techStack: true,
  location: true,
  experience: true,
  completedProjectsCount: true,
  specialization: true,
  bio: true,
  reviewsCount: true,
  status: true,
  isBusy: true,
  joinedAt: true,
} satisfies Prisma.UserSelect;

export type PublicFilteredUser = Prisma.UserGetPayload<{
  select: typeof USER_PUBLIC_LIST_SELECT;
}>;

export type PublicRankedUser = PublicFilteredUser & {
  rank: number | null;
};

const PUBLIC_USER_KEYS = Object.keys(USER_PUBLIC_LIST_SELECT) as Array<
  keyof PublicFilteredUser
>;

const pickPublicUserFields = (
  user: Record<string, any>,
): PublicFilteredUser => {
  const projected: Record<string, any> = {};
  for (const key of PUBLIC_USER_KEYS) {
    if (key in user) {
      projected[key] = user[key];
    }
  }
  return projected as PublicFilteredUser;
};

const normalizeTechToken = (value: string): string =>
  value.trim().toLowerCase().replace(/[\s.-]+/g, '');

const matchesTechFilter = (
  userTechStack: string[] | undefined,
  wantedTechs: string[],
): boolean => {
  if (!Array.isArray(userTechStack) || userTechStack.length === 0) return false;
  const userExact = userTechStack.map((t) => String(t).trim().toLowerCase());
  const userNormalized = userTechStack.map((t) =>
    normalizeTechToken(String(t)),
  );
  return wantedTechs.some((wanted) => {
    const exact = wanted.trim().toLowerCase();
    const norm = normalizeTechToken(wanted);
    if (!exact) return false;
    return (
      userExact.includes(exact) ||
      (norm.length > 0 && userNormalized.includes(norm))
    );
  });
};

const matchesSearchQuery = (
  user: PublicFilteredUser,
  searchTokens: string[],
): boolean => {
  if (searchTokens.length === 0) return true;
  const stackText = Array.isArray(user.techStack)
    ? user.techStack.join(' ')
    : '';
  const haystack = [
    user.name,
    user.specialization,
    user.location,
    user.bio,
    stackText,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return searchTokens.every((token) => haystack.includes(token));
};

// user/user.service.ts
@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  private async getCurrentUserLeaderboardRank(
    currentUserId: string,
    sortBy: 'rating' | 'projects' | 'experience',
  ): Promise<{ myRank: number | null; myRating: number | null }> {
    const me = await this.prisma.user.findFirst({
      where: { id: currentUserId, deletedAt: null },
      select: {
        role: true,
        rating: true,
        completedProjectsCount: true,
        experience: true,
        name: true,
      },
    });

    if (!me || me.role === 'ADMIN') {
      return { myRank: null, myRating: null };
    }

    const tieBreakerName = { name: { lt: me.name } };
    const baseScope = { deletedAt: null, role: { not: 'ADMIN' as UserRole } };

    let aheadWhere: Prisma.UserWhereInput;
    if (sortBy === 'projects') {
      aheadWhere = {
        ...baseScope,
        OR: [
          { completedProjectsCount: { gt: me.completedProjectsCount } },
          {
            completedProjectsCount: me.completedProjectsCount,
            rating: { gt: me.rating },
          },
          {
            completedProjectsCount: me.completedProjectsCount,
            rating: me.rating,
            experience: { gt: me.experience },
          },
          {
            completedProjectsCount: me.completedProjectsCount,
            rating: me.rating,
            experience: me.experience,
            ...tieBreakerName,
          },
        ],
      };
    } else if (sortBy === 'experience') {
      aheadWhere = {
        ...baseScope,
        OR: [
          { experience: { gt: me.experience } },
          { experience: me.experience, rating: { gt: me.rating } },
          {
            experience: me.experience,
            rating: me.rating,
            completedProjectsCount: { gt: me.completedProjectsCount },
          },
          {
            experience: me.experience,
            rating: me.rating,
            completedProjectsCount: me.completedProjectsCount,
            ...tieBreakerName,
          },
        ],
      };
    } else {
      aheadWhere = {
        ...baseScope,
        OR: [
          { rating: { gt: me.rating } },
          {
            rating: me.rating,
            completedProjectsCount: { gt: me.completedProjectsCount },
          },
          {
            rating: me.rating,
            completedProjectsCount: me.completedProjectsCount,
            experience: { gt: me.experience },
          },
          {
            rating: me.rating,
            completedProjectsCount: me.completedProjectsCount,
            experience: me.experience,
            ...tieBreakerName,
          },
        ],
      };
    }

    const aheadCount = await this.prisma.user.count({ where: aheadWhere });
    return {
      myRank: aheadCount + 1,
      myRating: me.rating,
    };
  }

  async getFilteredUsers(
    filters: UserFiltersDto,
    currentUserId?: string,
  ): Promise<{
    users: PublicRankedUser[];
    total: number;
    roleTotal: number;
    page: number;
    limit: number;
    totalPages: number;
    myRank: number | null;
    myTabRank: number | null;
    myRating: number | null;
    specialtyCounts: Record<UserSpecialtyFilter, number>;
  }> {
    const {
      search,
      rating,
      role,
      level,
      sortBy = 'rating',
      sortOrder = 'desc',
      specialty = 'ALL',
      tech,
      onlyAvailable,
      minExperience,
      minProjects,
      id,
      page = 1,
      limit = 10,
    } = filters;

    const currentPage = Math.max(1, Number(page) || 1);
    const currentLimit = Math.min(100, Math.max(1, Number(limit) || 10));
    const safeSortOrder: UserSortOrder = sortOrder === 'asc' ? 'asc' : 'desc';

    const baseWhere: Prisma.UserWhereInput = {
      deletedAt: null,
      status: { not: 'BLOCKED' },
      ...(id ? { id } : {}),
      role: role ?? { not: 'ADMIN' },
    };

    const leaderboardOrderBy: Prisma.UserOrderByWithRelationInput[] = [
      { rating: 'desc' },
      { completedProjectsCount: 'desc' },
      { experience: 'desc' },
      { name: 'asc' },
    ];

    const rankPromise = currentUserId
      ? this.getCurrentUserLeaderboardRank(currentUserId, sortBy)
      : Promise.resolve({ myRank: null, myRating: null });

    const [roleCandidates, rankInfo] = await Promise.all([
      this.prisma.user.findMany({
        where: baseWhere,
        select: USER_PUBLIC_LIST_SELECT,
        orderBy: leaderboardOrderBy,
      }),
      rankPromise,
    ]);

    // Глобальный рейтинг внутри выбранного таба/роли (всегда от лучшего рейтинга к меньшему)
    const leaderboardSorted = [...roleCandidates].sort((a, b) => {
      const ratingDiff = Number(b.rating ?? 0) - Number(a.rating ?? 0);
      if (ratingDiff !== 0) return ratingDiff;
      const projectsDiff =
        Number(b.completedProjectsCount ?? 0) -
        Number(a.completedProjectsCount ?? 0);
      if (projectsDiff !== 0) return projectsDiff;
      const expDiff = Number(b.experience ?? 0) - Number(a.experience ?? 0);
      if (expDiff !== 0) return expDiff;
      return String(a.name ?? '').localeCompare(String(b.name ?? ''), 'ru');
    });

    const globalRankMap = new Map<string, number>();
    leaderboardSorted.forEach((u, index) => {
      globalRankMap.set(u.id, index + 1);
    });

    const roleTotal = leaderboardSorted.length;
    const myTabRank =
      currentUserId && globalRankMap.has(currentUserId)
        ? (globalRankMap.get(currentUserId) ?? null)
        : null;

    const normalizedSearch = typeof search === 'string' ? search.trim() : '';
    const searchTokens = normalizedSearch
      ? normalizedSearch.toLowerCase().split(/\s+/).filter(Boolean)
      : [];

    const wantedTechs = Array.isArray(tech)
      ? tech.map((t) => t.trim()).filter(Boolean)
      : [];

    // Фильтрация по всем критериям, кроме специализации (чтобы вернуть актуальные счётчики по направлениям)
    const nonSpecialtyFiltered = leaderboardSorted.filter((user) => {
      if (typeof rating === 'number' && rating > 0) {
        if (Number(user.rating ?? 0) < rating) return false;
      }

      if (level) {
        const userLevel = String(user.level ?? '').toUpperCase();
        if (level === 'LEAD') {
          if (userLevel !== 'LEAD' && userLevel !== 'ARCHTECT') return false;
        } else if (userLevel !== level) {
          return false;
        }
      }

      if (onlyAvailable === true && Boolean(user.isBusy)) {
        return false;
      }

      if (typeof minExperience === 'number' && minExperience > 0) {
        if (Number(user.experience ?? 0) < minExperience) return false;
      }

      if (typeof minProjects === 'number' && minProjects > 0) {
        if (Number(user.completedProjectsCount ?? 0) < minProjects) {
          return false;
        }
      }

      if (wantedTechs.length > 0 && !matchesTechFilter(user.techStack, wantedTechs)) {
        return false;
      }

      if (searchTokens.length > 0 && !matchesSearchQuery(user, searchTokens)) {
        return false;
      }

      return true;
    });

    const specialtyCounts = {} as Record<UserSpecialtyFilter, number>;
    for (const spec of USER_SPECIALTY_OPTIONS) {
      specialtyCounts[spec] =
        spec === 'ALL'
          ? nonSpecialtyFiltered.length
          : nonSpecialtyFiltered.filter((u) => matchesDeveloperSpecialty(u, spec))
              .length;
    }

    const matched =
      specialty && specialty !== 'ALL'
        ? nonSpecialtyFiltered.filter((u) =>
            matchesDeveloperSpecialty(u, specialty),
          )
        : nonSpecialtyFiltered;

    const dirMultiplier = safeSortOrder === 'desc' ? -1 : 1;
    const sorted = [...matched].sort((a, b) => {
      if (sortBy === 'projects') {
        const diff =
          (Number(a.completedProjectsCount ?? 0) -
            Number(b.completedProjectsCount ?? 0)) *
          dirMultiplier;
        if (diff !== 0) return diff;
      } else if (sortBy === 'experience') {
        const diff =
          (Number(a.experience ?? 0) - Number(b.experience ?? 0)) *
          dirMultiplier;
        if (diff !== 0) return diff;
      } else {
        const diff =
          (Number(a.rating ?? 0) - Number(b.rating ?? 0)) * dirMultiplier;
        if (diff !== 0) return diff;
      }

      const ratingDiff = Number(b.rating ?? 0) - Number(a.rating ?? 0);
      if (ratingDiff !== 0) return ratingDiff;
      const projectsDiff =
        Number(b.completedProjectsCount ?? 0) -
        Number(a.completedProjectsCount ?? 0);
      if (projectsDiff !== 0) return projectsDiff;
      const expDiff = Number(b.experience ?? 0) - Number(a.experience ?? 0);
      if (expDiff !== 0) return expDiff;
      return String(a.name ?? '').localeCompare(String(b.name ?? ''), 'ru');
    });

    const total = sorted.length;
    const start = (currentPage - 1) * currentLimit;
    const users: PublicRankedUser[] = sorted
      .slice(start, start + currentLimit)
      .map((user) => ({
        ...pickPublicUserFields(user),
        rank: globalRankMap.get(user.id) ?? null,
      }));

    return {
      users,
      total,
      roleTotal,
      page: currentPage,
      limit: currentLimit,
      totalPages: total === 0 ? 0 : Math.ceil(total / currentLimit),
      ...rankInfo,
      myTabRank,
      specialtyCounts,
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
        ideaProjects: {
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
      ideaProjects,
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
        : Promise.resolve([]),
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
      Array.isArray(userAny.ideaProjects) && userAny.ideaProjects.length > 0
        ? Promise.resolve(userAny.ideaProjects)
        : this.prisma.ideaProject.findMany({
            where: { authorId: id },
            orderBy: { createdAt: 'desc' },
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
      ideaProjects: ideaProjects ?? [],
    } as Omit<User, 'passwordHash'> & {
      teamleadProjectsDetails: any[];
      developerProjectsDetails: any[];
      mentorProjectsDetails: any[];
      userExperience: UserExperience[];
      personalProject: any[];
      photos: any[];
      projects: any[];
      articlesCount: number;
      ideaProjects: any[];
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
        endDate: dto.isCurrent
          ? null
          : dto.endDate === null
            ? null
            : dto.endDate
              ? new Date(dto.endDate)
              : undefined,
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

  async getExperienceById(experienceId: string) {
    const experience = await this.prisma.userExperience.findUnique({
      where: { id: experienceId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            deletedAt: true,
          },
        },
      },
    });

    if (!experience || experience.user?.deletedAt) {
      throw new NotFoundException('Запись об опыте не найдена');
    }

    const { deletedAt: _deletedAt, ...publicUser } = experience.user;

    return {
      ...experience,
      user: publicUser,
    };
  }
}

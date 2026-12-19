import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { UpdateIdeaDto } from './dto/update-idea.dto';
import { GetIdeasDto } from './dto/get-ideas.dto';
import { CreateIdeaCommentDto, UpdateIdeaCommentDto } from './dto/create-idea-comment.dto';


@Injectable()
export class IdeasService {
  constructor(private readonly prisma: PrismaService) {}

  private toPublicUser(user: any) {
    if (!user) {
      return {
        id: 'unknown',
        name: 'Участник',
        avatar: null,
        role: 'DEVELOPER',
      };
    }

    return {
      id: user.id,
      name: user.name ?? 'Участник',
      avatar: user.avatar ?? null,
      role: user.role ?? 'DEVELOPER',
    };
  }

  private async enrichIdeas(ideas: any[], currentUserId: string) {
    if (ideas.length === 0) return [];

    const ideaIds = ideas.map((idea) => idea.id);

    const [myRatings, comments] = await Promise.all([
      this.prisma.ideaProjectRating.findMany({
        where: {
          userId: currentUserId,
          ideaId: { in: ideaIds },
        },
        select: { ideaId: true, value: true },
      }),
      this.prisma.ideaProjectComment.findMany({
        where: { ideaId: { in: ideaIds } },
        select: { ideaId: true },
      }),
    ]);

    const myRatingByIdea = new Map<string, number>();
    for (const r of myRatings) {
      myRatingByIdea.set(r.ideaId, r.value);
    }

    const commentsCountByIdea = new Map<string, number>();
    for (const c of comments) {
      commentsCountByIdea.set(
        c.ideaId,
        (commentsCountByIdea.get(c.ideaId) ?? 0) + 1,
      );
    }

    return ideas.map((idea) => ({
      id: idea.id,
      authorId: idea.authorId,
      title: idea.title,
      description: idea.description,
      markdownContent: idea.markdownContent ?? '',
      githubUrl: idea.githubUrl ?? null,
      liveUrl: idea.liveUrl ?? null,
      category: idea.category ?? null,
      techStack: Array.isArray(idea.techStack) ? idea.techStack : [],
      averageRating: Number(idea.averageRating ?? 0),
      ratingsCount: Number(idea.ratingsCount ?? 0),
      myRating: myRatingByIdea.get(idea.id) ?? null,
      commentsCount: commentsCountByIdea.get(idea.id) ?? 0,
      author: this.toPublicUser(idea.author),
      createdAt:
        idea.createdAt instanceof Date
          ? idea.createdAt.toISOString()
          : String(idea.createdAt),
      updatedAt:
        idea.updatedAt instanceof Date
          ? idea.updatedAt.toISOString()
          : String(idea.updatedAt),
    }));
  }

  // ============================================
  // 1. ПОЛУЧИТЬ СПИСОК ИДЕЙ С ФИЛЬТРАМИ
  // ============================================
  async getAllIdeas(dto: GetIdeasDto, currentUserId: string) {
    const {
      page = 1,
      limit = 12,
      search,
      category,
      techStack,
      minRating,
      authorId,
      hasGithub,
      hasLiveUrl,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = dto;

    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { markdownContent: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (category) {
      where.category = category;
    }

    if (authorId) {
      where.authorId = authorId;
    }

    if (typeof minRating === 'number' && minRating > 0) {
      where.averageRating = { gte: minRating };
    }

    if (hasGithub === true) {
      where.githubUrl = { not: null };
    }

    if (hasLiveUrl === true) {
      where.liveUrl = { not: null };
    }

    const allowedSort = [
      'createdAt',
      'averageRating',
      'ratingsCount',
      'title',
    ] as const;
    const safeSortBy = allowedSort.includes(sortBy) ? sortBy : 'createdAt';
    const safeSortOrder = sortOrder === 'asc' ? 'asc' : 'desc';
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(50, Math.max(1, Number(limit) || 12));
    const offset = (safePage - 1) * safeLimit;

    const authorInclude = {
      author: {
        select: { id: true, name: true, avatar: true, role: true },
      },
    } as const;

    let total = 0;
    let paginated: any[] = [];

    if (techStack && techStack.length > 0) {
      const normalizedWanted = techStack.map((t) => t.toLowerCase());
      const candidates = await this.prisma.ideaProject.findMany({
        where,
        select: { id: true, techStack: true },
        orderBy: { [safeSortBy]: safeSortOrder },
      });

      const matchingIds = candidates
        .filter((idea: { id: string; techStack: string[] }) => {
          const stack = Array.isArray(idea.techStack)
            ? idea.techStack.map((t) => t.toLowerCase())
            : [];
          return normalizedWanted.some((wanted) => stack.includes(wanted));
        })
        .map((idea) => idea.id);

      total = matchingIds.length;
      const pageIds = matchingIds.slice(offset, offset + safeLimit);

      if (pageIds.length > 0) {
        const fetched = await this.prisma.ideaProject.findMany({
          where: { id: { in: pageIds } },
          include: authorInclude,
        });
        const byId = new Map(fetched.map((item) => [item.id, item]));
        paginated = pageIds.map((id) => byId.get(id)).filter(Boolean);
      }
    } else {
      const [count, rows] = await this.prisma.$transaction([
        this.prisma.ideaProject.count({ where }),
        this.prisma.ideaProject.findMany({
          where,
          include: authorInclude,
          orderBy: { [safeSortBy]: safeSortOrder },
          skip: offset,
          take: safeLimit,
        }),
      ]);
      total = count;
      paginated = rows;
    }

    const totalPages = Math.max(1, Math.ceil(total / safeLimit));
    const items = await this.enrichIdeas(paginated, currentUserId);

    return {
      items,
      total,
      page: safePage,
      limit: safeLimit,
      totalPages,
    };
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ОДНУ ИДЕЮ ПО ID
  // ============================================
  async getIdeaById(id: string, currentUserId: string) {
    const idea = await this.prisma.ideaProject.findUnique({
      where: { id },
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    if (!idea) {
      throw new NotFoundException('Проект не найден');
    }

    const [enriched] = await this.enrichIdeas([idea], currentUserId);
    return enriched;
  }

  // ============================================
  // 3. СОЗДАТЬ ПРОЕКТ / ИДЕЮ
  // ============================================
  async createIdea(userId: string, dto: CreateIdeaDto) {
    const created = await this.prisma.ideaProject.create({
      data: {
        authorId: userId,
        title: dto.title,
        description: dto.description,
        markdownContent: dto.markdownContent ?? '',
        githubUrl: dto.githubUrl ?? null,
        liveUrl: dto.liveUrl ?? null,
        category: dto.category ?? null,
        techStack: dto.techStack ?? [],
        averageRating: 0,
        ratingsCount: 0,
      },
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    const [enriched] = await this.enrichIdeas([created], userId);
    return enriched;
  }

  // ============================================
  // 4. РЕДАКТИРОВАТЬ СВОЙ ПРОЕКТ / ИДЕЮ
  // ============================================
  async updateIdea(
    id: string,
    userId: string,
    userRole: string,
    dto: UpdateIdeaDto,
  ) {
    const existing = await this.prisma.ideaProject.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Проект не найден');
    }

    if (existing.authorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Вы можете редактировать только свои проекты');
    }

    const data: Record<string, unknown> = {};
    if (dto.title !== undefined) data.title = dto.title;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.markdownContent !== undefined) {
      data.markdownContent = dto.markdownContent;
    }
    if (dto.githubUrl !== undefined) data.githubUrl = dto.githubUrl;
    if (dto.liveUrl !== undefined) data.liveUrl = dto.liveUrl;

    if (dto.category !== undefined) data.category = dto.category;
    if (dto.techStack !== undefined) data.techStack = dto.techStack;

    const updated = await this.prisma.ideaProject.update({
      where: { id },
      data,
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    const [enriched] = await this.enrichIdeas([updated], userId);
    return enriched;
  }

  // ============================================
  // 5. УДАЛИТЬ СВОЙ ПРОЕКТ / ИДЕЮ
  // ============================================
  async deleteIdea(id: string, userId: string, userRole: string) {
    const existing = await this.prisma.ideaProject.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Проект не найден');
    }

    if (existing.authorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Вы можете удалять только свои проекты');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.ideaProjectRating.deleteMany({ where: { ideaId: id } });
      await tx.ideaProjectComment.deleteMany({ where: { ideaId: id } });
      await tx.ideaProject.delete({ where: { id } });
    });

    return { success: true, id };
  }

  // ============================================
  // 6. ОЦЕНИТЬ ПРОЕКТ ЗВЁЗДОЧКАМИ (1-5)
  // ============================================
  async rateIdea(ideaId: string, userId: string, value: number) {
    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.ideaProject.findUnique({
        where: { id: ideaId },
        select: { id: true },
      });

      if (!existing) {
        throw new NotFoundException('Проект не найден');
      }

      await tx.ideaProjectRating.upsert({
        where: {
          ideaId_userId: { ideaId, userId },
        },
        update: { value },
        create: { ideaId, userId, value },
      });

      const summary = await this.recalculateRating(tx, ideaId);
      return {
        ideaId,
        myRating: value,
        ...summary,
      };
    });
  }

  async removeRating(ideaId: string, userId: string) {
    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.ideaProject.findUnique({
        where: { id: ideaId },
        select: { id: true },
      });

      if (!existing) {
        throw new NotFoundException('Проект не найден');
      }

      await tx.ideaProjectRating.deleteMany({
        where: { ideaId, userId },
      });

      const summary = await this.recalculateRating(tx, ideaId);
      return {
        ideaId,
        myRating: null,
        ...summary,
      };
    });
  }

  private async recalculateRating(
    tx: Prisma.TransactionClient,
    ideaId: string,
  ) {
    const allRatings = await tx.ideaProjectRating.findMany({
      where: { ideaId },
      select: { value: true },
    });

    const ratingsCount = allRatings.length;
    const sum = allRatings.reduce((acc, item) => acc + Number(item.value), 0);
    const averageRating =
      ratingsCount > 0 ? Math.round((sum / ratingsCount) * 10) / 10 : 0;

    await tx.ideaProject.update({
      where: { id: ideaId },
      data: { averageRating, ratingsCount },
    });

    return { averageRating, ratingsCount };
  }

  // ============================================
  // 7. КОММЕНТАРИИ К ПРОЕКТАМ (ДЕРЕВО ДЛЯ components/ui/comments)
  // ============================================
  async getComments(ideaId: string) {
    const idea = await this.prisma.ideaProject.findUnique({
      where: { id: ideaId },
      select: { id: true },
    });

    if (!idea) {
      throw new NotFoundException('Проект не найден');
    }

    const all = await this.prisma.ideaProjectComment.findMany({
      where: { ideaId },
      include: {
        user: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    return this.buildCommentTree(all);
  }

  async createComment(
    ideaId: string,
    userId: string,
    dto: CreateIdeaCommentDto,
  ) {
    const cleanText = typeof dto.text === 'string' ? dto.text.trim() : '';
    if (!cleanText) {
      throw new BadRequestException('Комментарий не может быть пустым');
    }

    const idea = await this.prisma.ideaProject.findUnique({
      where: { id: ideaId },
      select: { id: true },
    });

    if (!idea) {
      throw new NotFoundException('Проект не найден');
    }

    if (dto.parentId) {
      const parent = await this.prisma.ideaProjectComment.findUnique({
        where: { id: dto.parentId },
        select: { id: true, ideaId: true },
      });

      if (!parent) {
        throw new NotFoundException(
          'Комментарий, на который вы отвечаете, не найден',
        );
      }

      if (parent.ideaId !== ideaId) {
        throw new BadRequestException('Комментарий принадлежит другому проекту');
      }
    }

    const created = await this.prisma.ideaProjectComment.create({
      data: {
        text: cleanText,
        userId,
        ideaId,
        parentId: dto.parentId ?? null,
      },
      include: {
        user: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    return {
      ...created,
      user: this.toPublicUser(created.user),
      replies: [],
    };
  }

  async updateComment(
    commentId: string,
    userId: string,
    userRole: string,
    dto: UpdateIdeaCommentDto,
  ) {
    const cleanText = typeof dto.text === 'string' ? dto.text.trim() : '';
    if (!cleanText) {
      throw new BadRequestException('Комментарий не может быть пустым');
    }

    const comment = await this.prisma.ideaProjectComment.findUnique({
      where: { id: commentId },
      select: { id: true, userId: true },
    });

    if (!comment) {
      throw new NotFoundException('Комментарий не найден');
    }

    if (comment.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException(
        'Вы можете редактировать только свои комментарии',
      );
    }

    const updated = await this.prisma.ideaProjectComment.update({
      where: { id: commentId },
      data: { text: cleanText },
      include: {
        user: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    return {
      ...updated,
      user: this.toPublicUser(updated.user),
    };
  }

  async deleteComment(commentId: string, userId: string, userRole: string) {
    const comment = await this.prisma.ideaProjectComment.findUnique({
      where: { id: commentId },
      select: { id: true, userId: true, ideaId: true },
    });

    if (!comment) {
      throw new NotFoundException('Комментарий не найден');
    }

    if (comment.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Вы можете удалять только свои комментарии');
    }

    const allIdeaComments = await this.prisma.ideaProjectComment.findMany({
      where: { ideaId: comment.ideaId },
      select: { id: true, parentId: true },
    });

    const idsToDelete = new Set<string>([commentId]);
    let added = true;
    while (added) {
      added = false;
      for (const item of allIdeaComments) {
        if (item.parentId && idsToDelete.has(item.parentId) && !idsToDelete.has(item.id)) {
          idsToDelete.add(item.id);
          added = true;
        }
      }
    }

    await this.prisma.ideaProjectComment.deleteMany({
      where: { id: { in: Array.from(idsToDelete) } },
    });

    return { success: true, id: commentId };
  }

  private buildCommentTree(comments: any[]) {
    const byId = new Map<string, any>();
    const roots: any[] = [];

    for (const comment of comments) {
      byId.set(comment.id, {
        id: comment.id,
        userId: comment.userId,
        ideaId: comment.ideaId,
        text: comment.text,
        parentId: comment.parentId ?? null,
        user: this.toPublicUser(comment.user),
        createdAt:
          comment.createdAt instanceof Date
            ? comment.createdAt.toISOString()
            : String(comment.createdAt),
        updatedAt:
          comment.updatedAt instanceof Date
            ? comment.updatedAt.toISOString()
            : String(comment.updatedAt),
        replies: [],
      });
    }

    for (const comment of comments) {
      const node = byId.get(comment.id);

      if (comment.parentId && byId.has(comment.parentId)) {
        const parent = byId.get(comment.parentId);
        node.replyTo = {
          commentId: parent.id,
          userId: parent.user.id,
          userName: parent.user.name,
        };
        parent.replies.push(node);
      } else {
        roots.push(node);
      }
    }

    return roots;
  }
}

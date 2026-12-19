import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateArticleCommentDto,
  UpdateArticleCommentDto,
} from './dto/create-article-comment.dto';
import { CreateArticleDto } from './dto/create-article.dto';
import { GetArticlesDto } from './dto/get-articles.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticlesService {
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

  private calculateReadTime(markdown: string): number {
    const plainText = markdown
      .replace(/```[\s\S]*?```/g, ' code ')
      .replace(/`[^`]*`/g, ' code ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[#>*_~\-|]/g, ' ')
      .trim();

    if (!plainText) return 1;
    const words = plainText.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }

  private async enrichArticles(articles: any[], currentUserId: string) {
    if (articles.length === 0) return [];

    const articleIds = articles.map((a) => a.id);

    const [myLikes, comments] = await Promise.all([
      this.prisma.articleLike.findMany({
        where: {
          userId: currentUserId,
          articleId: { in: articleIds },
        },
        select: { articleId: true },
      }),
      this.prisma.articleComment.findMany({
        where: { articleId: { in: articleIds } },
        select: { articleId: true },
      }),
    ]);

    const likedSet = new Set(myLikes.map((l) => l.articleId));
    const commentsCountByArticle = new Map<string, number>();
    for (const c of comments) {
      commentsCountByArticle.set(
        c.articleId,
        (commentsCountByArticle.get(c.articleId) ?? 0) + 1,
      );
    }

    return articles.map((article) => ({
      id: article.id,
      authorId: article.authorId,
      title: article.title,
      description: article.description ?? null,
      content: article.content || article.markdownContent || '',
      markdownContent: article.markdownContent || article.content || '',
      category: article.category ?? null,
      tags: Array.isArray(article.tags) ? article.tags : [],
      coverUrl: article.coverUrl ?? null,
      readTimeMinutes: Number(article.readTimeMinutes ?? 1),
      isPublished: article.isPublished !== false,
      likesCount: Number(article.likesCount ?? 0),
      viewsCount: Number(article.viewsCount ?? 0),
      isLiked: likedSet.has(article.id),
      commentsCount: commentsCountByArticle.get(article.id) ?? 0,
      author: this.toPublicUser(article.author),
      createdAt:
        article.createdAt instanceof Date
          ? article.createdAt.toISOString()
          : String(article.createdAt),
      updatedAt:
        article.updatedAt instanceof Date
          ? article.updatedAt.toISOString()
          : String(article.updatedAt),
    }));
  }

  // ============================================
  // 1. ПОЛУЧИТЬ СПИСОК СТАТЕЙ С ФИЛЬТРАМИ
  // ============================================
  async getAllArticles(dto: GetArticlesDto, currentUserId: string) {
    const {
      page = 1,
      limit = 12,
      search,
      category,
      tags,
      authorId,
      onlyDrafts,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = dto;

    const conditions: Prisma.ArticleWhereInput[] = [];

    if (onlyDrafts) {
      conditions.push({ authorId: currentUserId, isPublished: false });
    } else if (authorId) {
      if (authorId !== currentUserId) {
        conditions.push({ authorId, isPublished: true });
      } else {
        conditions.push({ authorId });
      }
    } else {
      conditions.push({
        OR: [{ isPublished: true }, { authorId: currentUserId }],
      });
    }

    if (category) {
      conditions.push({ category });
    }

    if (search && search.trim()) {
      const needle = search.trim();
      conditions.push({
        OR: [
          { title: { contains: needle, mode: 'insensitive' } },
          { description: { contains: needle, mode: 'insensitive' } },
          { markdownContent: { contains: needle, mode: 'insensitive' } },
          { content: { contains: needle, mode: 'insensitive' } },
        ],
      });
    }

    const where: Prisma.ArticleWhereInput =
      conditions.length === 1 ? conditions[0] : { AND: conditions };

    const allowedSort = [
      'createdAt',
      'likesCount',
      'readTimeMinutes',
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

    if (tags && tags.length > 0) {
      const normalizedWanted = tags.map((t) => t.toLowerCase());
      const candidates = await this.prisma.article.findMany({
        where,
        select: { id: true, tags: true },
        orderBy: { [safeSortBy]: safeSortOrder },
      });

      const matchingIds = candidates
        .filter((article: { id: string; tags: string[] }) => {
          const articleTags = Array.isArray(article.tags)
            ? article.tags.map((t) => t.toLowerCase())
            : [];
          return normalizedWanted.some((wanted) =>
            articleTags.includes(wanted),
          );
        })
        .map((a) => a.id);

      total = matchingIds.length;
      const pageIds = matchingIds.slice(offset, offset + safeLimit);

      if (pageIds.length > 0) {
        const fetched = await this.prisma.article.findMany({
          where: { id: { in: pageIds } },
          include: authorInclude,
        });
        const byId = new Map(fetched.map((item) => [item.id, item]));
        paginated = pageIds.map((id) => byId.get(id)).filter(Boolean);
      }
    } else {
      const [count, rows] = await this.prisma.$transaction([
        this.prisma.article.count({ where }),
        this.prisma.article.findMany({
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
    const items = await this.enrichArticles(paginated, currentUserId);

    return {
      items,
      total,
      page: safePage,
      limit: safeLimit,
      totalPages,
    };
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ОДНУ СТАТЬЮ ПО ID (чистое чтение без накрутки просмотров)
  // ============================================
  async getArticleById(id: string, currentUserId: string, userRole?: string) {
    const article = await this.prisma.article.findUnique({
      where: { id },
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    if (!article) {
      throw new NotFoundException('Статья не найдена');
    }

    if (
      article.isPublished === false &&
      article.authorId !== currentUserId &&
      userRole !== 'ADMIN'
    ) {
      throw new ForbiddenException('Эта статья находится в черновиках автора');
    }

    const [enriched] = await this.enrichArticles([article], currentUserId);
    return enriched;
  }

  async recordView(id: string, currentUserId: string, userRole?: string) {
    const article = await this.prisma.article.findUnique({
      where: { id },
      select: { id: true, isPublished: true, authorId: true, viewsCount: true },
    });

    if (!article) {
      throw new NotFoundException('Статья не найдена');
    }

    if (
      article.isPublished === false &&
      article.authorId !== currentUserId &&
      userRole !== 'ADMIN'
    ) {
      throw new ForbiddenException('Эта статья находится в черновиках автора');
    }

    if (article.isPublished === false || article.authorId === currentUserId) {
      return {
        articleId: id,
        viewsCount: Number(article.viewsCount ?? 0),
      };
    }

    const updated = await this.prisma.article.update({
      where: { id },
      data: { viewsCount: { increment: 1 } },
      select: { id: true, viewsCount: true },
    });

    return {
      articleId: updated.id,
      viewsCount: Number(updated.viewsCount ?? 0),
    };
  }

  // ============================================
  // 3. СОЗДАТЬ СТАТЬЮ
  // ============================================
  async createArticle(userId: string, dto: CreateArticleDto) {
    const resolvedMarkdown = (dto.markdownContent ?? dto.content ?? '').trim();
    if (resolvedMarkdown.length < 20) {
      throw new BadRequestException(
        'Статья должна содержать минимум 20 символов',
      );
    }

    const readTimeMinutes = this.calculateReadTime(resolvedMarkdown);

    const created = await this.prisma.article.create({
      data: {
        authorId: userId,
        title: dto.title,
        description: dto.description ?? null,
        content: resolvedMarkdown,
        markdownContent: resolvedMarkdown,
        category: dto.category ?? null,
        tags: dto.tags ?? [],
        coverUrl: dto.coverUrl ?? null,
        readTimeMinutes,
        isPublished: dto.isPublished ?? true,
        likesCount: 0,
        viewsCount: 0,
      },
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    const [enriched] = await this.enrichArticles([created], userId);
    return enriched;
  }

  // ============================================
  // 4. РЕДАКТИРОВАТЬ СВОЮ СТАТЬЮ
  // ============================================
  async updateArticle(
    id: string,
    userId: string,
    userRole: string,
    dto: UpdateArticleDto,
  ) {
    const existing = await this.prisma.article.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Статья не найдена');
    }

    if (existing.authorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException(
        'Вы можете редактировать только свои статьи',
      );
    }

    const data: Record<string, unknown> = {};
    if (dto.title !== undefined) data.title = dto.title;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.markdownContent !== undefined || dto.content !== undefined) {
      const resolvedMarkdown = (dto.markdownContent ?? dto.content ?? '').trim();
      if (resolvedMarkdown.length < 20) {
        throw new BadRequestException(
          'Статья должна содержать минимум 20 символов',
        );
      }
      data.content = resolvedMarkdown;
      data.markdownContent = resolvedMarkdown;
      data.readTimeMinutes = this.calculateReadTime(resolvedMarkdown);
    }
    if (dto.category !== undefined) data.category = dto.category;
    if (dto.tags !== undefined) data.tags = dto.tags;
    if (dto.coverUrl !== undefined) data.coverUrl = dto.coverUrl;
    if (dto.isPublished !== undefined) data.isPublished = dto.isPublished;

    const updated = await this.prisma.article.update({
      where: { id },
      data,
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
    });

    const [enriched] = await this.enrichArticles([updated], userId);
    return enriched;
  }

  // ============================================
  // 5. УДАЛИТЬ СВОЮ СТАТЬЮ
  // ============================================
  async deleteArticle(id: string, userId: string, userRole: string) {
    const existing = await this.prisma.article.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Статья не найдена');
    }

    if (existing.authorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Вы можете удалять только свои статьи');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.articleLike.deleteMany({ where: { articleId: id } });
      await tx.articleComment.deleteMany({ where: { articleId: id } });
      await tx.article.delete({ where: { id } });
    });

    return { success: true, id };
  }

  // ============================================
  // 6. ЛАЙК / ОТМЕНА ЛАЙКА СТАТЬИ
  // ============================================
  async toggleLike(articleId: string, userId: string) {
    return this.prisma.$transaction(async (tx) => {
      const existingArticle = await tx.article.findUnique({
        where: { id: articleId },
        select: { id: true, isPublished: true, authorId: true },
      });

      if (!existingArticle) {
        throw new NotFoundException('Статья не найдена');
      }

      if (
        existingArticle.isPublished === false &&
        existingArticle.authorId !== userId
      ) {
        throw new ForbiddenException('Нельзя оценить неопубликованный черновик');
      }

      const existingLike = await tx.articleLike.findUnique({
        where: { articleId_userId: { articleId, userId } },
      });

      let isLiked = false;
      if (existingLike) {
        await tx.articleLike.deleteMany({
          where: { articleId, userId },
        });
        isLiked = false;
      } else {
        await tx.articleLike.create({
          data: { articleId, userId },
        });
        isLiked = true;
      }

      const likesCount = await tx.articleLike.count({
        where: { articleId },
      });

      await tx.article.update({
        where: { id: articleId },
        data: { likesCount },
      });

      return {
        articleId,
        isLiked,
        likesCount,
      };
    });
  }

  // ============================================
  // 7. КОММЕНТАРИИ К СТАТЬЯМ (ДЕРЕВО ДЛЯ components/ui/comments)
  // ============================================
  async getComments(articleId: string) {
    const article = await this.prisma.article.findUnique({
      where: { id: articleId },
      select: { id: true },
    });

    if (!article) {
      throw new NotFoundException('Статья не найдена');
    }

    const all = await this.prisma.articleComment.findMany({
      where: { articleId },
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
    articleId: string,
    userId: string,
    dto: CreateArticleCommentDto,
  ) {
    const cleanText = typeof dto.text === 'string' ? dto.text.trim() : '';
    if (!cleanText) {
      throw new BadRequestException('Комментарий не может быть пустым');
    }

    const article = await this.prisma.article.findUnique({
      where: { id: articleId },
      select: { id: true },
    });

    if (!article) {
      throw new NotFoundException('Статья не найдена');
    }

    if (dto.parentId) {
      const parent = await this.prisma.articleComment.findUnique({
        where: { id: dto.parentId },
        select: { id: true, articleId: true },
      });

      if (!parent) {
        throw new NotFoundException(
          'Комментарий, на который вы отвечаете, не найден',
        );
      }

      if (parent.articleId !== articleId) {
        throw new BadRequestException('Комментарий принадлежит другой статье');
      }
    }

    const created = await this.prisma.articleComment.create({
      data: {
        text: cleanText,
        userId,
        articleId,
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
    dto: UpdateArticleCommentDto,
  ) {
    const cleanText = typeof dto.text === 'string' ? dto.text.trim() : '';
    if (!cleanText) {
      throw new BadRequestException('Комментарий не может быть пустым');
    }

    const comment = await this.prisma.articleComment.findUnique({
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

    const updated = await this.prisma.articleComment.update({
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
    const comment = await this.prisma.articleComment.findUnique({
      where: { id: commentId },
      select: { id: true, userId: true, articleId: true },
    });

    if (!comment) {
      throw new NotFoundException('Комментарий не найден');
    }

    if (comment.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Вы можете удалять только свои комментарии');
    }

    const allArticleComments = await this.prisma.articleComment.findMany({
      where: { articleId: comment.articleId },
      select: { id: true, parentId: true },
    });

    const idsToDelete = new Set<string>([commentId]);
    let added = true;
    while (added) {
      added = false;
      for (const item of allArticleComments) {
        if (
          item.parentId &&
          idsToDelete.has(item.parentId) &&
          !idsToDelete.has(item.id)
        ) {
          idsToDelete.add(item.id);
          added = true;
        }
      }
    }

    await this.prisma.articleComment.deleteMany({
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
        articleId: comment.articleId,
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

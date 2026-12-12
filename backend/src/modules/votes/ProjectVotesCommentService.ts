import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProjectVotesCommentService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly commentIncludes = {
    user: {
      select: { id: true, name: true, avatar: true, role: true },
    },
  };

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

  async createComment(
    votingProjectId: string,
    userId: string,
    dto: { text: string; parentId?: string },
  ) {
    const cleanText = typeof dto.text === 'string' ? dto.text.trim() : '';
    if (!cleanText) {
      throw new BadRequestException('Комментарий не может быть пустым');
    }

    const project = await this.prisma.votingProject.findUnique({
      where: { id: votingProjectId },
      select: { id: true, status: true },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    if (dto.parentId) {
      const parent = await this.prisma.votingProjectComment.findUnique({
        where: { id: dto.parentId },
        select: { id: true, votingProjectId: true },
      });

      if (!parent) {
        throw new NotFoundException(
          'Комментарий, на который вы отвечаете, не найден',
        );
      }

      if (parent.votingProjectId !== votingProjectId) {
        throw new BadRequestException(
          'Комментарий принадлежит другому проекту',
        );
      }
    }

    const created = await this.prisma.votingProjectComment.create({
      data: {
        text: cleanText,
        userId,
        votingProjectId,
        parentId: dto.parentId ?? null,
      },
      include: this.commentIncludes,
    });

    return {
      ...created,
      user: this.toPublicUser(created.user),
      replies: [],
    };
  }

  async getProjectCommentsById(votingProjectId: string) {
    const project = await this.prisma.votingProject.findUnique({
      where: { id: votingProjectId },
      select: { id: true },
    });

    if (!project) {
      throw new NotFoundException('Заявка не найдена');
    }

    const all = await this.prisma.votingProjectComment.findMany({
      where: { votingProjectId },
      include: this.commentIncludes,
      orderBy: { createdAt: 'asc' },
    });

    return this.buildCommentTree(all);
  }

  async findOne(id: string) {
    const comment = await this.prisma.votingProjectComment.findUnique({
      where: { id },
      include: this.commentIncludes,
    });

    if (!comment) {
      throw new NotFoundException('Комментарий не найден');
    }

    return comment;
  }

  async update(
    id: string,
    userId: string,
    userRole: string,
    dto: { text: string },
  ) {
    const cleanText = typeof dto.text === 'string' ? dto.text.trim() : '';
    if (!cleanText) {
      throw new BadRequestException('Комментарий не может быть пустым');
    }

    const comment = await this.prisma.votingProjectComment.findUnique({
      where: { id },
      select: { id: true, userId: true },
    });

    if (!comment) {
      throw new NotFoundException('Комментарий не найден');
    }

    const isOwner = comment.userId === userId;
    const isAdmin = userRole === 'ADMIN';

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException(
        'Вы можете редактировать только свои комментарии',
      );
    }

    const updated = await this.prisma.votingProjectComment.update({
      where: { id },
      data: { text: cleanText },
      include: this.commentIncludes,
    });

    return {
      ...updated,
      user: this.toPublicUser(updated.user),
    };
  }

  async remove(id: string, userId: string, userRole: string) {
    const comment = await this.prisma.votingProjectComment.findUnique({
      where: { id },
      select: { id: true, userId: true, votingProjectId: true },
    });

    if (!comment) {
      throw new NotFoundException('Комментарий не найден');
    }

    const isOwner = comment.userId === userId;
    const isAdmin = userRole === 'ADMIN';

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException('Вы можете удалять только свои комментарии');
    }

    const allProjectComments = await this.prisma.votingProjectComment.findMany({
      where: { votingProjectId: comment.votingProjectId },
      select: { id: true, parentId: true },
    });

    const idsToDelete = new Set<string>([id]);
    let added = true;
    while (added) {
      added = false;
      for (const item of allProjectComments) {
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

    await this.prisma.votingProjectComment.deleteMany({
      where: { id: { in: Array.from(idsToDelete) } },
    });

    return { success: true, id };
  }

  // Собираем дерево произвольной глубины из плоского списка одним проходом
  private buildCommentTree(comments: any[]) {
    const byId = new Map<string, any>();
    const roots: any[] = [];

    for (const comment of comments) {
      byId.set(comment.id, {
        ...comment,
        user: this.toPublicUser(comment.user),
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

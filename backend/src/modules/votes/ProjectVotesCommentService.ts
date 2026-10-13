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

  async createComment(
    votingProjectId: string,
    userId: string,
    dto: { text: string; parentId?: string },
  ) {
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
      // Никакого сплющивания — parentId может указывать на комментарий
      // любого уровня вложенности
    }

    return this.prisma.votingProjectComment.create({
      data: {
        text: dto.text.trim(),
        userId,
        votingProjectId,
        parentId: dto.parentId ?? null,
      },
      include: this.commentIncludes,
    });
  }
  async getProjectCommentsById(votingProjectId: string) {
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
    const comment = await this.prisma.votingProjectComment.findUnique({
      where: { id },
      select: { id: true, userId: true },
    });

    if (!comment) {
      throw new NotFoundException('Комментарий не найден');
    }

    // Редактировать может только автор или админ
    const isOwner = comment.userId === userId;
    const isAdmin = userRole === 'ADMIN';

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException(
        'Вы можете редактировать только свои комментарии',
      );
    }

    return this.prisma.votingProjectComment.update({
      where: { id },
      data: { text: dto.text.trim() },
      include: this.commentIncludes,
    });
  }

  async remove(id: string, userId: string, userRole: string) {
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
      throw new ForbiddenException('Вы можете удалять только свои комментарии');
    }

    await this.prisma.votingProjectComment.delete({ where: { id } });

    return { success: true, id };
  }

  // Собираем дерево произвольной глубины из плоского списка одним проходом
  private buildCommentTree(comments: any[]) {
  const byId = new Map<string, any>();
  const roots: any[] = [];

  for (const comment of comments) {
    byId.set(comment.id, { ...comment, replies: [] });
  }

  for (const comment of comments) {
    const node = byId.get(comment.id);

    if (comment.parentId && byId.has(comment.parentId)) {
      const parent = byId.get(comment.parentId);
      // Кому адресован ответ — берём автора родителя,
      // а не всегда автора самого верхнего комментария ветки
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

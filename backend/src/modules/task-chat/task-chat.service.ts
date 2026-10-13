import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MessageHistoryDto } from './dto/message-history.dto';
import { TaskMessageResponseDto } from './dto/comment-response.dto';

@Injectable()
@Injectable()
export class TaskChatService {
  constructor(private prisma: PrismaService) {}

  private readonly commentIncludes = {
    author: {
      select: { id: true, name: true, avatar: true, role: true },
    },
  };

  async createComment(
    taskId: string,
    userId: string,
    dto: { text: string; parentId?: string },
  ) {
    const task = await this.prisma.task.findUnique({ where: { id: taskId } });
    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    if (dto.parentId) {
      const parentComment = await this.prisma.taskComment.findUnique({
        where: { id: dto.parentId },
      });
      if (!parentComment) {
        throw new NotFoundException('Родительский комментарий не найден');
      }
    }

    const comment = await this.prisma.taskComment.create({
      data: {
        taskId,
        authorId: userId,
        text: dto.text,
        parentId: dto.parentId || null,
      },
      include: this.commentIncludes,
    });

    // Увеличиваем счетчик комментариев в задаче
    await this.prisma.task.update({
      where: { id: taskId },
      data: { commentsCount: { increment: 1 } },
    });

    return comment;
  }

  async getTaskCommentsById(taskId: string) {
    const comments = await this.prisma.taskComment.findMany({
      where: { taskId },
      include: this.commentIncludes,
      orderBy: { createdAt: 'asc' },
    });

    // Форматируем под TaskProjectComment интерфейс
    const formatted = comments.map((c) => ({
      id: c.id,
      authorId: c.authorId,
      text: c.text,
      createdAt: c.createdAt.toISOString(),
      parentId: c.parentId,
      user: c.author,
    }));

    return this.buildCommentTree(formatted);
  }

  async findOne(id: string) {
    const comment = await this.prisma.taskComment.findUnique({
      where: { id },
      include: this.commentIncludes,
    });
    if (!comment) throw new NotFoundException('Комментарий не найден');
    return comment;
  }

  async update(
    id: string,
    userId: string,
    userRole: string,
    dto: { text: string },
  ) {
    const comment = await this.findOne(id);

    if (comment.authorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Нет прав для редактирования');
    }

    return this.prisma.taskComment.update({
      where: { id },
      data: { text: dto.text },
      include: this.commentIncludes,
    });
  }

  async remove(id: string, userId: string, userRole: string) {
    const comment = await this.findOne(id);

    if (comment.authorId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Нет прав для удаления');
    }

    await this.prisma.taskComment.delete({ where: { id } });

    // Уменьшаем счетчик
    await this.prisma.task.update({
      where: { id: comment.taskId },
      data: { commentsCount: { decrement: 1 } },
    });

    return { success: true };
  }

  // Собираем дерево произвольной глубины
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
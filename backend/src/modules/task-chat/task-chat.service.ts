import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MessageHistoryDto } from './dto/message-history.dto';
import { TaskMessageResponseDto } from './dto/comment-response.dto';
import { TaskComment } from '@prisma/client';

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

    return comment;
  }

async getTaskCommentsById(taskId: string, userId: string): Promise<TaskComment[]>{
  const [comments, read] = await Promise.all([
    this.prisma.taskComment.findMany({
      where: { taskId },
      include: this.commentIncludes,
      orderBy: { createdAt: 'asc' },
    }),
    this.prisma.taskCommentRead.findUnique({
      where: { userId_taskId: { userId, taskId } },
      select: { lastReadAt: true },
    }),
  ]);

  const lastReadAt = read?.lastReadAt ?? null;
  const hasReadRecord = !!read;

  const formatted = comments.map((c) => ({
    id: c.id,
    authorId: c.authorId,
    text: c.text,
    createdAt: c.createdAt.toISOString(),
    parentId: c.parentId,
    user: c.author,
    isUnread: c.authorId !== userId && hasReadRecord && c.createdAt > lastReadAt!,
  }));

  return  this.buildCommentTree(formatted) // 👈 только дерево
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

  async markAsRead(taskId: string, userId: string) {
    const last = await this.prisma.taskComment.findFirst({
      where: { taskId },
      orderBy: { createdAt: 'desc' },
      select: { createdAt: true },
    });

    const target = last?.createdAt ?? new Date();

    // Не откатываем курсор назад при гонках (два таба)
    const existing = await this.prisma.taskCommentRead.findUnique({
      where: { userId_taskId: { userId, taskId } },
      select: { lastReadAt: true },
    });

    if (existing && existing.lastReadAt >= target) {
      return { lastReadAt: existing.lastReadAt.toISOString() };
    }

    const result = await this.prisma.taskCommentRead.upsert({
      where: { userId_taskId: { userId, taskId } },
      create: { userId, taskId, lastReadAt: target },
      update: { lastReadAt: target },
    });

    return { lastReadAt: result.lastReadAt.toISOString() };
  }

  //нельзя много  на каждую катрочку. Один батч на всех.
  async getUnreadCountsForTasks(
    taskIds: string[],
    userId: string,
  ): Promise<Record<string, number>> {
    if (taskIds.length === 0) return {};

    // задачи без курсора → 0 (правило «первый заход = прочитано»)
    const reads = await this.prisma.taskCommentRead.findMany({
      where: { userId, taskId: { in: taskIds } },
      select: { taskId: true, lastReadAt: true },
    });
    const readByTask = new Map(reads.map((r) => [r.taskId, r.lastReadAt]));

    const withCursor = taskIds.filter((id) => readByTask.has(id));
    const result: Record<string, number> = Object.fromEntries(
      taskIds.map((id) => [id, 0]),
    );
    if (withCursor.length === 0) return result;

    const minCursor = new Date(
      Math.min(...withCursor.map((id) => readByTask.get(id)!.getTime())),
    );

    const rows = await this.prisma.taskComment.findMany({
      where: {
        taskId: { in: withCursor },
        authorId: { not: userId },
        createdAt: { gt: minCursor }, // раньше вытаскивались вообще все чужие комментарии
      },
      select: { taskId: true, createdAt: true },
    });

    for (const row of rows) {
      const lastReadAt = readByTask.get(row.taskId)!;
      if (row.createdAt > lastReadAt) result[row.taskId] += 1;
    }
    return result;
  }

  async getUnreadCountsForProject(projectId: string, userId: string) {
    const participant = await this.prisma.projectParticipant.findUnique({
      where: { projectId_userId: { projectId, userId } },
      select: { id: true },
    });
    if (!participant) throw new ForbiddenException('Нет доступа к проекту');

    const tasks = await this.prisma.task.findMany({
      where: { projectId },
      select: { id: true },
    });

    return this.getUnreadCountsForTasks(
      tasks.map((t) => t.id),
      userId,
    );
  }

}

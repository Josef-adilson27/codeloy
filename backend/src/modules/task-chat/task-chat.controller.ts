import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import { TaskChatService } from './task-chat.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { type Response } from 'express';

import { UpdateCommentDto } from './dto/update-comment.dto';
import { PrismaService } from '../prisma/prisma.service';
import { SendTaskMessageDto } from './dto/send-message.dto';

@Controller('task_chat')
export class TaskChatController {
  constructor(
    private readonly taskChatService: TaskChatService,
    private prisma: PrismaService,
  ) {}

  // ============================================
  // SSE: Поток комментариев (реальное время)
  // ============================================
  @Get('stream/:taskId')
  async streamMessages(
    @Param('taskId') taskId: string,
    @CurrentUser() user: UserJwtType,
    @Res() response: Response,
    @Req() req: any,
  ) {
    // Проверяем доступ
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        project: {
          include: {
            participants: { where: { userId: user.id } },
          },
        },
      },
    });
    if (!task || task.project.participants.length === 0) {
      throw new ForbiddenException('Нет доступа к задаче');
    }

    response.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });

    const history = await this.taskChatService.getMessages(taskId, user.id, 50);
    response.write(
      `data: ${JSON.stringify({ type: 'history', ...history })}\n\n`,
    );

    this.taskChatService.addClient(taskId, response);

    req.on('close', () => {
      this.taskChatService.removeClient(taskId, response);
    });
  }

  // ============================================
  // История комментариев
  // ============================================
  @Get(':taskId/messages')
  @HttpCode(HttpStatus.OK)
  async getMessages(
    @Param('taskId') taskId: string,
    @CurrentUser() user: UserJwtType,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.taskChatService.getMessages(
      taskId,
      user.id,
      limit ? parseInt(limit) : 50,
      cursor,
    );
  }

  // ============================================
  // Отправить комментарий
  // ============================================
  @Post('send')
  @HttpCode(HttpStatus.CREATED)
  async sendMessage(
    @CurrentUser() user: UserJwtType,
    @Body() dto: SendTaskMessageDto,
  ) {}

  // ============================================
  // Удалить комментарий
  // ============================================
  @Delete('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async deleteMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {}
}

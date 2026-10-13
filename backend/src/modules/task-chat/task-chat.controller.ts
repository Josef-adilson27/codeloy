import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { TaskChatService } from './task-chat.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';

@UseGuards(JwtAuthGuard)
@Controller('task_chat')
export class TaskChatController {
  constructor(private readonly taskChatService: TaskChatService) {}

  @Post(':taskId')
  @HttpCode(HttpStatus.CREATED)
  async createComment(
    @Param('taskId') taskId: string,
    @Body() dto: { text: string; parentId?: string },
        @CurrentUser()
    user: UserJwtType,
  ) {

    return this.taskChatService.createComment(taskId, user.id, dto);
  }

  @Get(':taskId')
  async getTaskCommentsById(@Param('taskId') taskId: string) {
    return await this.taskChatService.getTaskCommentsById(taskId);
  }

  @Patch(':commentId')
  async update(
    @Param('commentId') commentId: string,
    @Body() dto: { text: string },
      @CurrentUser()
    user: UserJwtType,
  ) {
    return await this.taskChatService.update(
      commentId,
      user.id,
      user.role,
      dto,
    );
  }

  @Delete(':commentId')
  @HttpCode(HttpStatus.OK)
  async remove(
    @Param('commentId') commentId: string,
    @CurrentUser() user: { id: string; role: string },
  ) {
    return await this.taskChatService.remove(commentId, user.id, user.role);
  }
}
// taskboard/taskboard.controller.ts
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  Res,
  Req,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { type Response } from 'express';
import { TaskboardService } from './taskboard.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';

@Controller('taskboard')
@UseGuards(JwtAuthGuard)
export class TaskboardController {
  constructor(private readonly taskboardService: TaskboardService) {}

  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАДАЧИ ПРОЕКТА
  // ============================================
  @Get(':projectId')
  @HttpCode(HttpStatus.OK)
  async getTasks(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.getTasks(projectId, user.id);
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ЗАДАЧИ ПО СТАТУСУ
  // ============================================
  @Get(':projectId/status/:status')
  @HttpCode(HttpStatus.OK)
  async getTasksByStatus(
    @Param('projectId') projectId: string,
    @Param('status') status: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.getTasksByStatus(projectId, status, user.id);
  }

  // ============================================
  // 3. ПОЛУЧИТЬ ОДНУ ЗАДАЧУ
  // ============================================
  @Get('tasks/:taskId')
  @HttpCode(HttpStatus.OK)
  async getTask(
    @Param('taskId') taskId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.getTask(taskId, user.id);
  }

  // ============================================
  // 4. СОЗДАТЬ ЗАДАЧУ
  // ============================================
  @Post(':projectId/tasks')
  @HttpCode(HttpStatus.CREATED)
  async createTask(
    @Param('projectId') projectId: string,
    @Body() dto: CreateTaskDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.createTask(projectId, user.id, dto);
  }

  // ============================================
  // 5. ОБНОВИТЬ ЗАДАЧУ
  // ============================================
  @Patch('tasks/:taskId')
  @HttpCode(HttpStatus.OK)
  async updateTask(
    @Param('taskId') taskId: string,
    @Body() dto: UpdateTaskDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return await this.taskboardService.updateTask(taskId, user.id, dto);
  }

  // ============================================
  // НАЗНАЧИТЬ ИСПОЛНИТЕЛЯ
  // ============================================
  @Patch('tasks/:taskId/assign')
  @HttpCode(HttpStatus.OK)
  async assignTask(
    @Param('taskId') taskId: string,
    @Body() dto: { taskId: string; assigneeUserId: string },
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.assignTask(
      taskId,
      user.id,
      dto.assigneeUserId,
    );
  }

  // ============================================
  // СНЯТЬ ИСПОЛНИТЕЛЯ
  // ============================================
  @Delete('tasks/:taskId/assign')
  @HttpCode(HttpStatus.OK)
  async unassignTask(
    @Param('taskId') taskId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.unassignTask(taskId, user.id);
  }

  // ============================================
  // 6. ИЗМЕНИТЬ СТАТУС (главное действие!)
  // ============================================
  @Patch('tasks/:taskId/status')
  @HttpCode(HttpStatus.OK)
  async updateTaskStatus(
    @Param('taskId') taskId: string,
    @Body() dto: UpdateTaskStatusDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.updateTaskStatus(taskId, user.id, dto);
  }

  // ============================================
  // 7. УДАЛИТЬ ЗАДАЧУ
  // ============================================
  @Delete('tasks/:taskId')
  @HttpCode(HttpStatus.OK)
  async deleteTask(
    @Param('taskId') taskId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return await this.taskboardService.deleteTask(taskId, user);
  }

  // ============================================
  // 8. SSE: ПОТОК ОБНОВЛЕНИЙ
  // ============================================
  @Get('stream/:projectId')
  async streamTaskBoard(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Res() response: Response,
    @Req() req: any,
  ) {
    return this.taskboardService.streamTaskBoard(
      projectId,
      user.id,
      response,
      req,
    );
  }

  @Get('/:projectId/history')
  @HttpCode(HttpStatus.OK)
  async getTaskHistory(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.taskboardService.getTasksHistory(
      projectId,
      user.id,
      page ? Number(page) : undefined,
      limit ? Number(limit) : undefined,
    );
  }
  // ============================================
  // 9. СТАТИСТИКА
  // ============================================
  @Get(':projectId/stats')
  @HttpCode(HttpStatus.OK)
  async getStats(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.getStats(projectId, user.id);
  }
}

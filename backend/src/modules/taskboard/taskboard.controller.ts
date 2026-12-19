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
import type { Request, Response } from 'express';
import { TaskboardService } from './taskboard.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { AssignTaskDto } from './dto/assign-task.dto';
import { CreateRetroItemDto, UpdateRetroItemDto } from './dto/retrospective.dto';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { UserJwtType } from '../auth/user.types.ts/user.types';

@Controller('taskboard')
@UseGuards(JwtAuthGuard)
export class TaskboardController {
  constructor(private readonly taskboardService: TaskboardService) {}

  // ============================================
  // РЕТРОСПЕКТИВА (статические префиксы выше :projectId)
  // ============================================
  @Patch('retrospective/:itemId')
  @HttpCode(HttpStatus.OK)
  async updateRetroItem(
    @Param('itemId') itemId: string,
    @Body() dto: UpdateRetroItemDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.updateRetroItem(itemId, user.id, dto);
  }

  @Delete('retrospective/:itemId')
  @HttpCode(HttpStatus.OK)
  async deleteRetroItem(
    @Param('itemId') itemId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.deleteRetroItem(itemId, user.id);
  }

  // ============================================
  // SSE: ПОТОК ОБНОВЛЕНИЙ
  // ============================================
  @Get('stream/:projectId')
  async streamTaskBoard(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Res() response: Response,
    @Req() req: Request,
  ) {
    return this.taskboardService.streamTaskBoard(
      projectId,
      user.id,
      response,
      req,
    );
  }

  // ============================================
  // ОПЕРАЦИИ С ЗАДАЧАМИ
  // ============================================
  @Get('tasks/:taskId')
  @HttpCode(HttpStatus.OK)
  async getTask(
    @Param('taskId') taskId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.getTask(taskId, user.id);
  }

  @Patch('tasks/:taskId')
  @HttpCode(HttpStatus.OK)
  async updateTask(
    @Param('taskId') taskId: string,
    @Body() dto: UpdateTaskDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.updateTask(taskId, user.id, dto);
  }

  @Patch('tasks/:taskId/assign')
  @HttpCode(HttpStatus.OK)
  async assignTask(
    @Param('taskId') taskId: string,
    @Body() dto: AssignTaskDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.assignTask(
      taskId,
      user.id,
      dto.assigneeUserId,
    );
  }

  @Delete('tasks/:taskId/assign')
  @HttpCode(HttpStatus.OK)
  async unassignTask(
    @Param('taskId') taskId: string,
    @CurrentUser() user: UserJwtType,
    @Query('assigneeUserId') assigneeUserId?: string,
  ) {
    return this.taskboardService.unassignTask(taskId, user.id, assigneeUserId);
  }

  @Patch('tasks/:taskId/status')
  @HttpCode(HttpStatus.OK)
  async updateTaskStatus(
    @Param('taskId') taskId: string,
    @Body() dto: UpdateTaskStatusDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.updateTaskStatus(taskId, user.id, dto);
  }

  @Delete('tasks/:taskId')
  @HttpCode(HttpStatus.OK)
  async deleteTask(
    @Param('taskId') taskId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.deleteTask(taskId, user);
  }

  // ============================================
  // ПРОЕКТНЫЕ ЭНДПОИНТЫ
  // ============================================
  @Get(':projectId/retrospective')
  @HttpCode(HttpStatus.OK)
  async getRetrospective(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Query('weekStart') weekStart?: string,
  ) {
    return this.taskboardService.getRetrospective(projectId, user.id, weekStart);
  }

  @Post(':projectId/retrospective')
  @HttpCode(HttpStatus.CREATED)
  async createRetroItem(
    @Param('projectId') projectId: string,
    @Body() dto: CreateRetroItemDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.createRetroItem(projectId, user.id, dto);
  }

  @Get(':projectId/status/:status')
  @HttpCode(HttpStatus.OK)
  async getTasksByStatus(
    @Param('projectId') projectId: string,
    @Param('status') status: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.getTasksByStatus(projectId, status, user.id);
  }

  @Post(':projectId/tasks')
  @HttpCode(HttpStatus.CREATED)
  async createTask(
    @Param('projectId') projectId: string,
    @Body() dto: CreateTaskDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.createTask(projectId, user.id, dto);
  }

  @Get(':projectId/history')
  @HttpCode(HttpStatus.OK)
  async getTaskHistory(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('fieldName') fieldName?: string,
    @Query('search') search?: string,
  ) {
    return this.taskboardService.getTasksHistory(
      projectId,
      user.id,
      page ? Number(page) : undefined,
      limit ? Number(limit) : undefined,
      fieldName,
      search,
    );
  }

  @Get(':projectId/stats')
  @HttpCode(HttpStatus.OK)
  async getStats(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.getStats(projectId, user.id);
  }

  @Get(':projectId')
  @HttpCode(HttpStatus.OK)
  async getTasks(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.taskboardService.getTasks(projectId, user.id);
  }
}
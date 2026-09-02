import { Body, Controller, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminGuard } from './guard/AdminGuard';

@Controller('admin')
@UseGuards(AdminGuard) // Защита от не-админов
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // ============ ПОЛЬЗОВАТЕЛИ ============
  
  // Получить всех пользователей с пагинацией и фильтрацией
  @Get('users')
  async getAllUsers(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('search') search: string,
    @Query('role') role: string,
    @Query('isBlocked') isBlocked: boolean,
    @Query('sortBy') sortBy: string,
    @Query('sortOrder') sortOrder: 'asc' | 'desc'
  ) {
    return this.adminService.getAllUsers({
      page,
      limit,
      search,
      role,
      isBlocked,
      sortBy,
      sortOrder
    });
  }

  // Получить детальную информацию о пользователе
  @Get('users/:id')
  async getUserById(@Param('id') id: string) {
    return this.adminService.getUserById(id);
  }

  // Получить статистику пользователя (активность, проекты, связи и т.д.)
  @Get('users/:id/statistics')
  async getUserStatistics(@Param('id') id: string) {
    return this.adminService.getUserStatistics(id);
  }

  // Заблокировать пользователя
  @Patch('users/:id/block')
  async blockUser(@Param('id') id: string) {
    return this.adminService.blockUser(id);
  }

  // Разблокировать пользователя
  @Patch('users/:id/unblock')
  async unblockUser(@Param('id') id: string) {
    return this.adminService.unblockUser(id);
  }

  // ============ ПРОЕКТЫ ============
  
  // Получить все проекты с пагинацией и фильтрацией
  @Get('projects')
  async getAllProjects(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('search') search: string,
    @Query('userId') userId: string,
    @Query('isActive') isActive: boolean,
    @Query('sortBy') sortBy: string,
    @Query('sortOrder') sortOrder: 'asc' | 'desc'
  ) {
    return this.adminService.getAllProjects({
      page,
      limit,
      search,
      userId,
      isActive,
      sortBy,
      sortOrder
    });
  }

  // Получить детальную информацию о проекте
  @Get('projects/:id')
  async getProjectById(@Param('id') id: string) {
    return this.adminService.getProjectById(id);
  }

  // Получить статистику проекта
  @Get('projects/:id/statistics')
  async getProjectStatistics(@Param('id') id: string) {
    return this.adminService.getProjectStatistics(id);
  }

  // ============ ССЫЛКИ (LINKS) ============
  
  // Получить все ссылки с пагинацией и фильтрацией
  @Get('links')
  async getAllLinks(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('search') search: string,
    @Query('projectId') projectId: string,
    @Query('userId') userId: string,
    @Query('sortBy') sortBy: string,
    @Query('sortOrder') sortOrder: 'asc' | 'desc'
  ) {
    return this.adminService.getAllLinks({
      page,
      limit,
      search,
      projectId,
      userId,
      sortBy,
      sortOrder
    });
  }

  // Получить детальную информацию о ссылке
  @Get('links/:id')
  async getLinkById(@Param('id') id: string) {
    return this.adminService.getLinkById(id);
  }

  // ============ ДАШБОРД / СТАТИСТИКА ============
  
  // Главная статистика для дашборда
  @Get('dashboard')
  async getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  // Получить аналитику по датам
  @Get('analytics')
  async getAnalytics(
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @Query('type') type: 'users' | 'projects' | 'links'
  ) {
    return this.adminService.getAnalytics({
      startDate,
      endDate,
      type
    });
  }

  // Получить топ пользователей по активности
  @Get('top-users')
  async getTopUsers(
    @Query('limit') limit: number
  ) {
    return this.adminService.getTopUsers(limit);
  }

  // Получить недавнюю активность
  @Get('recent-activity')
  async getRecentActivity(
    @Query('limit') limit: number
  ) {
    return this.adminService.getRecentActivity(limit);
  }

  // ============ СИСТЕМНЫЕ НАСТРОЙКИ ============
  
  // Получить системные настройки
  @Get('settings')
  async getSystemSettings() {
    return this.adminService.getSystemSettings();
  }

  // Обновить системные настройки
  @Patch('settings')
  async updateSystemSettings(@Body() settings: any) {
    return this.adminService.updateSystemSettings(settings);
  }

  // ============ ЖУРНАЛЫ / ЛОГИ ============
  
  // Получить логи действий админов
  @Get('logs')
  async getAdminLogs(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('action') action: string,
    @Query('adminId') adminId: string
  ) {
    return this.adminService.getAdminLogs({
      page,
      limit,
      action,
      adminId
    });
  }
}
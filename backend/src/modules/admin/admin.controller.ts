import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { AdminService } from './admin.service';
import {
  GetAdminProjectsDto,
  GetAdminUsersDto,
  GetAdminVacanciesDto,
  UpdateAdminProjectStatusDto,
  UpdateAdminUserRoleDto,
} from '../dto/admin-query.dto';
import { AdminGuard } from './guard/AdminGuard';

@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  @HttpCode(HttpStatus.OK)
  async getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  // ============ ПОЛЬЗОВАТЕЛИ ============

  @Get('users')
  @HttpCode(HttpStatus.OK)
  async getAllUsers(@Query() query: GetAdminUsersDto) {
    return this.adminService.getAllUsers(query);
  }

  @Patch('users/:id/role')
  @HttpCode(HttpStatus.OK)
  async updateUserRole(
    @Param('id') id: string,
    @Body() dto: UpdateAdminUserRoleDto,
    @CurrentUser() admin: UserJwtType,
  ) {
    return this.adminService.updateUserRole(id, dto.role, admin.id);
  }

  @Patch('users/:id/block')
  @HttpCode(HttpStatus.OK)
  async blockUser(
    @Param('id') id: string,
    @CurrentUser() admin: UserJwtType,
  ) {
    return this.adminService.blockUser(id, admin.id);
  }

  @Patch('users/:id/unblock')
  @HttpCode(HttpStatus.OK)
  async unblockUser(@Param('id') id: string) {
    return this.adminService.unblockUser(id);
  }

  @Delete('users/:id')
  @HttpCode(HttpStatus.OK)
  async deleteUser(
    @Param('id') id: string,
    @CurrentUser() admin: UserJwtType,
  ) {
    return this.adminService.deleteUser(id, admin.id);
  }

  // ============ ПРОЕКТЫ ============

  @Get('projects')
  @HttpCode(HttpStatus.OK)
  async getAllProjects(@Query() query: GetAdminProjectsDto) {
    return this.adminService.getAllProjects(query);
  }

  @Patch('projects/:id/status')
  @HttpCode(HttpStatus.OK)
  async updateProjectStatus(
    @Param('id') id: string,
    @Body() dto: UpdateAdminProjectStatusDto,
  ) {
    return this.adminService.updateProjectStatus(id, dto);
  }

  @Delete('projects/:id')
  @HttpCode(HttpStatus.OK)
  async deleteProject(@Param('id') id: string) {
    return this.adminService.deleteProject(id);
  }

  // ============ ВАКАНСИИ (ТРЕБУЕМЫЕ РОЛИ) ============

  @Get('vacancies')
  @HttpCode(HttpStatus.OK)
  async getAllVacancies(@Query() query: GetAdminVacanciesDto) {
    return this.adminService.getAllVacancies(query);
  }

  @Delete('vacancies/:id')
  @HttpCode(HttpStatus.OK)
  async deleteVacancy(@Param('id') id: string) {
    return this.adminService.deleteVacancy(id);
  }
}
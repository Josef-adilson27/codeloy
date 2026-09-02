import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { ProjectVoteService } from './projectVotes.service';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import {type UserJwtType } from '../auth/user.types.ts/user.types';
import { UpdateProjectVouteDto } from './dto/update-vote.dto';
import { CreateProjectVouteDto } from './dto/create-vote.dto';


@Controller('voutes')
@UseGuards(JwtAuthGuard)
export class ProjectVoteController {
  constructor(private readonly projectVoteService: ProjectVoteService) {}

  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАЯВКИ
  // ============================================
  
  @Get()
  @HttpCode(HttpStatus.OK)
  async getAllBounties(@CurrentUser() user: UserJwtType) {
    return this.projectVoteService.getAllBounties(user.id);
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ЗАЯВКУ ПО ID
  // ============================================
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getBountyById(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.getBountyById(id, user.id);
  }

  // ============================================
  // 3. СОЗДАТЬ ЗАЯВКУ
  // ============================================
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createBounty(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateProjectVouteDto,
  ) {
    return this.projectVoteService.createBounty(user.id, dto);
  }

  // ============================================
  // 4. ОБНОВИТЬ ЗАЯВКУ
  // ============================================
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async updateBounty(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateProjectVouteDto,
  ) {
    return this.projectVoteService.updateBounty(id, user.id, dto);
  }

  // ============================================
  // 5. УДАЛИТЬ ЗАЯВКУ
  // ============================================
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteBounty(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.deleteBounty(id, user.id);
  }

  // ============================================
  // 6. ПРОГОЛОСОВАТЬ ЗА ЗАЯВКУ
  // ============================================
  @Post(':id/vote')
  @HttpCode(HttpStatus.OK)
  async voteBounty(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.voteBounty(id, user.id);
  }


  // ============================================
  // 8. ПОЛУЧИТЬ СТАТИСТИКУ
  // ============================================

  @Get('stats')
  @HttpCode(HttpStatus.OK)
  async getStats() {
    return this.projectVoteService.getStats();
  }

  // ============================================
  // 9. ПОЛУЧИТЬ МОИ ЗАЯВКИ
  // ============================================
  @Get('my')
  @HttpCode(HttpStatus.OK)
  async getMyBounties(@CurrentUser() user: UserJwtType) {
    return this.projectVoteService.getMyBounties(user.id);
  }

  // ============================================
  // 10. ЗАКРЫТЬ ЗАЯВКУ
  // ============================================
  @Patch(':id/close')
  @HttpCode(HttpStatus.OK)
  async closeBounty(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.closeBounty(id, user.id);
  }
}
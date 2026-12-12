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
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { UpdateProjectVouteDto } from './dto/update-vote.dto';
import { CreateProjectVouteDto } from './dto/create-vote.dto';
import { ProjectVoteService } from './projectVotes.service';
import { GetVotingProjectsDto } from './dto/get-voting-projects.dto';
import { LaunchVotingProjectDto, LeaveVotingProjectDto } from './dto/vote-actions.dto';


@Controller('votes')
@UseGuards(JwtAuthGuard, ThrottlerGuard)
export class ProjectVoteController {
  constructor(private readonly projectVoteService: ProjectVoteService) {}

  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАЯВКИ
  // ============================================
  @Get('votes')
  @HttpCode(HttpStatus.OK)
  async getAllVotes(@Query() dto: GetVotingProjectsDto) {
    return this.projectVoteService.getVotingProjects(dto);
  }

  // ============================================
  // 3. СОЗДАТЬ ЗАЯВКУ
  // ============================================
  @Post('create_project')
  @Throttle({ default: { limit: 15, ttl: 60000 } })
  @HttpCode(HttpStatus.CREATED)
  async createVotingProject(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateProjectVouteDto,
  ) {
    return this.projectVoteService.createVotingProject(user.id, user.role, dto);
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ЗАЯВКУ ПО ID
  // ============================================
  @Get('project/:id')
  @HttpCode(HttpStatus.OK)
  async getVoteById(@Param('id') id: string) {
    return this.projectVoteService.getVoteById(id);
  }

  // ============================================
  // 4. ОБНОВИТЬ ЗАЯВКУ
  // ============================================
  @Put('update_voting_project/:id')
  @HttpCode(HttpStatus.OK)
  async updateVote(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateProjectVouteDto,
  ) {
    return this.projectVoteService.updateVote(id, user.id, user.role, dto);
  }

  // ============================================
  // 5. УДАЛИТЬ ЗАЯВКУ
  // ============================================
  @Delete('delete_voting_project/:id')
  @HttpCode(HttpStatus.OK)
  async deleteVote(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.deleteVote(id, user.id, user.role);
  }

  // @Delete('leave_voting_project_by_teamlead')
  // @HttpCode(HttpStatus.OK)
  // async leaveVotingProjectAsTeamlead(
  //   @CurrentUser() user: UserJwtType,
  //   @Body() dto: { projectId: string; reason: string },
  // ) {
  //   return this.projectVoteService.leaveVotingProjectAsTeamlead(
  //     dto.projectId,
  //     user.id,
  //     dto.reason,
  //   );
  // }

  // ============================================
  // 7. ПОЛУЧИТЬ СТАТИСТИКУ
  // ============================================
  @Get('stats')
  @HttpCode(HttpStatus.OK)
  async getStats() {
    return this.projectVoteService.getStats();
  }

  // ============================================
  // 8. ПОЛУЧИТЬ МОИ ПРОЕКТЫ
  // ============================================
  @Get('my_projects')
  @HttpCode(HttpStatus.OK)
  async getMyProjects(@CurrentUser() user: UserJwtType) {
    return this.projectVoteService.getMyProjects(user.id);
  }

  // ============================================
  // 10. ВЫБРАТЬ ЗАЯВКУ (для тимлида)
  // ============================================
  @Post('take_by_teamlead/:projectId')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async takeProjectByTemlead(
    @Param('projectId') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.takeProjectByTemlead(id, user.id, user.role);
  }

  @Post('leave_by_teamlead/:projectId')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async leaveProjectByTemlead(
    @Param('projectId') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() body: LeaveVotingProjectDto,
  ) {
    return this.projectVoteService.leaveProjectByTemlead(
      id,
      user.id,
      user.role,
      body?.reason,
    );
  }

  @Post('take_by_initiator/:projectId')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async takeProjectByInitator(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.takeProjectByInitiator(projectId, user);
  }

  @Post('leave_by_initiator/:projectId')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async leaveProjectByInitator(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Body() body: LeaveVotingProjectDto,
  ) {
    return this.projectVoteService.leaveProjectByInitiator(
      projectId,
      user,
      body?.reason,
    );
  }

  @Post('vote/:projectId')
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async giveVote(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.giveVote(projectId, user.id);
  }

  @Delete('vote/:projectId')
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async removeVote(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.removeVote(projectId, user.id);
  }

  @Post('launch_project/:projectId')
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async launchProject(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: LaunchVotingProjectDto,
  ) {
    return this.projectVoteService.launchProject(projectId, user.id, dto);
  }

  @Post('restore/:votingProjectId')
  @HttpCode(HttpStatus.OK)
  async restoreFromArchive(
    @Param('votingProjectId') votingProjectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.restoreFromArchive(
      votingProjectId,
      user.id,
      user.role,
    );
  }
}
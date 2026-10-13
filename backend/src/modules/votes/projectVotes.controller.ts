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
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { UpdateProjectVouteDto } from './dto/update-vote.dto';
import { CreateProjectVouteDto } from './dto/create-vote.dto';
import { ProjectVoteService } from './projectVotes.service';
import { GetVotingProjectsDto } from './dto/get-voting-projects.dto';

@Controller('votes')
@UseGuards(JwtAuthGuard)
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
  @HttpCode(HttpStatus.CREATED)
  async createVotingProject(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateProjectVouteDto,
  ) {
    return this.projectVoteService.createVotingProject(user.id, user.role, dto);
  }

  // ============================================
  // 4. ОБНОВИТЬ ЗАЯВКУ
  // ============================================
  // @Put('update_voting_project/:id')
  // @HttpCode(HttpStatus.OK)
  // async updateVote(
  //   @Param('id') id: string,
  //   @CurrentUser() user: UserJwtType,
  //   @Body() dto: UpdateProjectVouteDto,
  // ) {
  //   return this.projectVoteService.updateVote(id, user.id, dto);
  // }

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
  @HttpCode(HttpStatus.OK)
  async takeProjectByTemlead(
    @Param('projectId') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.takeProjectByTemlead(id, user.id, user.role);
  }

  // ============================================
  // 10. ВЫБРАТЬ ЗАЯВКУ (для тимлида)
  // ============================================

  @Post('leave_by_teamlead/:projectId')
  @HttpCode(HttpStatus.OK)
  async leaveProjectByTemlead(
    @Param('projectId') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.leaveProjectByTemlead(
      id,
      user.id,
      user.role,
    );
  }

  @Post('take_by_initiator/:projectId')
  @HttpCode(HttpStatus.OK)
  async takeProjectByInitator(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.takeProjectByInitiator(projectId, user);
  }

  @Post('leave_by_initiator/:projectId')
  @HttpCode(HttpStatus.OK)
  async leaveProjectByInitator(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.leaveProjectByInitiator(projectId, user);
  }

  @Post('vote/:projectId')
  @HttpCode(HttpStatus.OK)
  async giveVote(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.giveVote(projectId, user.id);
  }

  @Delete('vote/:projectId')
  @HttpCode(HttpStatus.OK)
  async removeVote(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVoteService.removeVote(projectId, user.id);
  }

  @Post('launch_project/:projectId')
  @HttpCode(HttpStatus.OK)
  async launchProject(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Body()
    dto: {
      projectUrl: string;
      acceptedDeveloperIds: string[];
      rejectedDeveloperIds: string[];
    },
  ) {
    return this.projectVoteService.launchProject(projectId, user.id, dto);
  }

  @Post('restore/:votingProjectId')
  async restoreFromArchive(
    @Param('votingProjectId') votingProjectId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    await this.projectVoteService.restoreFromArchive(votingProjectId, user.id);
  }
}
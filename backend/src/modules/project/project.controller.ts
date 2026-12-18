import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { DeveloperRatingCriteria, ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { FilterProjectsDto } from './dto/filter-projects.dto';
import { ChangeProjectStatusDto } from './dto/change-project-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  Project,
  TeamleadProjectsDetails,
} from '@prisma/client';

@UseGuards(JwtAuthGuard)
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Post('create_project')
  @HttpCode(HttpStatus.OK)
  async createProject(
    @CurrentUser()
    user: UserJwtType,
    @Body() data: CreateProjectDto,
  ) {
    return this.projectService.createProject(user.id, data);
  }

  @Get('get_user_projects/:userId')
  async useGetUserProjects(
    @Param('userId') userId: string,
    @CurrentUser() currentUser: UserJwtType,
  ) {
    const isValidUserId = userId && userId !== 'undefined' && userId !== 'null';

    const targetUserId = isValidUserId ? userId : currentUser.id;

    return this.projectService.getUserProjects(targetUserId);
  }

  @Patch('update_project/:projectId')
  @HttpCode(HttpStatus.OK)
  async updateProject(
    @CurrentUser()
    user: UserJwtType,
    @Param('projectId') projectId: string,
    @Body() data: UpdateProjectDto,
  ) {
    return this.projectService.updateProject(projectId, user.id, data);
  }

  @Patch('change_project_status')
  @HttpCode(HttpStatus.OK)
  async changeProjectsStatus(
    @Body()
    data: ChangeProjectStatusDto,
    @CurrentUser()
    user: UserJwtType,
  ) {
    return this.projectService.changeProjectsStatus(user.id, data);
  }

  @Post('get_projects_by_filters')
  @HttpCode(HttpStatus.OK)
  async getFilteredProjects(
    @Body()
    filters: FilterProjectsDto,
  ) {
    return this.projectService.getFilteredProjects(filters);
  }

  @Post('create_project_link')
  async createProjectLink(
    @Body() data: { projectId: string; name: string; link: string },
  ) {
    return this.projectService.createProjectLink(data);
  }

  @Delete('delete_project_link/:id')
  async deleteProjectLink(@Param('id') id: string) {
    return this.projectService.deleteProjectLink(id);
  }

  // удалить пользователя из проект
  @HttpCode(HttpStatus.OK)
  @Delete('kickout_user')
  async kickOutUserFromProject(
    @CurrentUser() user: UserJwtType,
    @Body()
    data: { projectId: string; developerId: string; kickOutReason: string },
  ) {
    return await this.projectService.kickOutUserFromProject(data, user.id);
  }

  @Delete('developer_leave')
  @HttpCode(HttpStatus.OK)
  async leaveProjectAsDeveloper(
    @Body() data: { leaveReason: string; projectId: string },
    @CurrentUser() user: UserJwtType,
  ) {
    return await this.projectService.leaveProjectAsDeveloper(data, user);
  }

  @Patch('teamlead_set_rating_for_developer')
  @HttpCode(HttpStatus.OK)
  async TeamleadSetRatingForDeveloper(
    @Body()
    data: {
      userId: string;
      teamleadId: string;
      projectId: string;
      criteria: DeveloperRatingCriteria;
      teamleadReview: string;
    },
  ) {
    return await this.projectService.teamleadSetRatingForDeveloper(data);
  }

  @Post('teamlead_leave')
  @HttpCode(HttpStatus.OK)
  async leaveProjectAsTeamlead(
    @Body()
    data: { leaveReason: string; projectId: string; newTeamleadId: string },
    @CurrentUser() user: UserJwtType,
  ) {
    return await this.projectService.leaveProjectAsTeamlead(data, user);
  }

  @Get(':projectId/details')
  @HttpCode(HttpStatus.OK)
  async getDetailedProjectById(@Param('projectId') projectId: string): Promise<{
    type: 'DEVELOPER' | 'MENTOR' | 'TEAMLEAD';
    project: Project;
    details:
      | TeamleadProjectsDetails
      | DeveloperProjectsDetails
      | MentorProjectsDetails;
  }> {
    return await this.projectService.getDetailedProjectById(projectId);
  }
  @Get(':projectId')
  async getProjectById(
    @Param('projectId') projectId: string,
  ): Promise<Project | null> {
    return await this.projectService.getProjectById(projectId);
  }
}

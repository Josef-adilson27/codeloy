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
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { ProjectVotesCommentService } from './ProjectVotesCommentService';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';

@Controller('votes_comments')
@UseGuards(JwtAuthGuard)
export class ProjectVotesCommentController {
  constructor(
    private readonly projectVotesCommentService: ProjectVotesCommentService,
  ) {}

  @Post(':projectId')
  @HttpCode(HttpStatus.CREATED)
  async createComment(
    @Param('projectId') projectId: string,
    @Body() dto: { text: string; parentId?: string },
    @CurrentUser() user: UserJwtType,
  ) {
    return this.projectVotesCommentService.createComment(
      projectId,
      user.id,
      dto,
    );
  }

  @Get(':projectId')
  async getProjectCommentsById(@Param('projectId') projectId: string) {
    return await this.projectVotesCommentService.getProjectCommentsById(
      projectId,
    );
  }

  @Patch(':commentId')
  async update(
    @Param('commentId') commentId: string,
    @Body() dto: { text: string },
    @CurrentUser() user: UserJwtType,
  ) {
    return await this.projectVotesCommentService.update(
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
    @CurrentUser() user: UserJwtType,
  ) {
    return await this.projectVotesCommentService.remove(
      commentId,
      user.id,
      user.role,
    );
  }
}
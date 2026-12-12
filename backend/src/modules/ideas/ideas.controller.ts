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
  Query,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { GetIdeasDto } from './dto/get-ideas.dto';

import { RateIdeaDto } from './dto/rate-idea.dto';
import { UpdateIdeaDto } from './dto/update-idea.dto';
import { IdeasService } from './ideas.service';
import { CreateIdeaCommentDto, UpdateIdeaCommentDto } from './dto/create-idea-comment.dto';

@Controller('ideas')
@UseGuards(JwtAuthGuard, ThrottlerGuard)
export class IdeasController {
  constructor(private readonly ideasService: IdeasService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAllIdeas(
    @Query() query: GetIdeasDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.ideasService.getAllIdeas(query, user.id);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getIdeaById(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.ideasService.getIdeaById(id, user.id);
  }

  @Post()
  @Throttle({ default: { limit: 15, ttl: 60000 } })
  @HttpCode(HttpStatus.CREATED)
  async createIdea(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateIdeaDto,
  ) {
    return this.ideasService.createIdea(user.id, dto);
  }

  @Patch(':id')
  @Throttle({ default: { limit: 25, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async updateIdea(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateIdeaDto,
  ) {
    return this.ideasService.updateIdea(id, user.id, user.role, dto);
  }

  @Delete(':id')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async deleteIdea(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.ideasService.deleteIdea(id, user.id, user.role);
  }

  @Post(':id/rate')
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async rateIdea(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: RateIdeaDto,
  ) {
    return this.ideasService.rateIdea(id, user.id, dto.value);
  }

  @Delete(':id/rate')
  @Throttle({ default: { limit: 30, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async removeRating(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.ideasService.removeRating(id, user.id);
  }

  @Get(':id/comments')
  @HttpCode(HttpStatus.OK)
  async getComments(@Param('id') id: string) {
    return this.ideasService.getComments(id);
  }

  @Post(':id/comments')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.CREATED)
  async createComment(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateIdeaCommentDto,
  ) {
    return this.ideasService.createComment(id, user.id, dto);
  }

  @Patch('comments/:commentId')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async updateComment(
    @Param('commentId') commentId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateIdeaCommentDto,
  ) {
    return this.ideasService.updateComment(commentId, user.id, user.role, dto);
  }

  @Delete('comments/:commentId')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async deleteComment(
    @Param('commentId') commentId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.ideasService.deleteComment(commentId, user.id, user.role);
  }
}
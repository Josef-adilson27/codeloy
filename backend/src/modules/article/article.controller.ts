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
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { type UserJwtType } from '../auth/user.types.ts/user.types';

import {
  CreateArticleCommentDto,
  UpdateArticleCommentDto,
} from './dto/create-article-comment.dto';
import { CreateArticleDto } from './dto/create-article.dto';
import { GetArticlesDto } from './dto/get-articles.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ArticlesService } from './article.service';

@Controller('articles')
@UseGuards(JwtAuthGuard)
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAllArticles(
    @Query() query: GetArticlesDto,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.articlesService.getAllArticles(query, user.id);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getArticleById(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.articlesService.getArticleById(id, user.id, user.role);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createArticle(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateArticleDto,
  ) {
    return this.articlesService.createArticle(user.id, dto);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async updateArticle(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateArticleDto,
  ) {
    return this.articlesService.updateArticle(id, user.id, user.role, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteArticle(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.articlesService.deleteArticle(id, user.id, user.role);
  }

  @Post(':id/like')
  @HttpCode(HttpStatus.OK)
  async toggleLike(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.articlesService.toggleLike(id, user.id);
  }

  @Get(':id/comments')
  @HttpCode(HttpStatus.OK)
  async getComments(@Param('id') id: string) {
    return this.articlesService.getComments(id);
  }

  @Post(':id/comments')
  @HttpCode(HttpStatus.CREATED)
  async createComment(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateArticleCommentDto,
  ) {
    return this.articlesService.createComment(id, user.id, dto);
  }

  @Patch('comments/:commentId')
  @HttpCode(HttpStatus.OK)
  async updateComment(
    @Param('commentId') commentId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateArticleCommentDto,
  ) {
    return this.articlesService.updateComment(
      commentId,
      user.id,
      user.role,
      dto,
    );
  }

  @Delete('comments/:commentId')
  @HttpCode(HttpStatus.OK)
  async deleteComment(
    @Param('commentId') commentId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.articlesService.deleteComment(commentId, user.id, user.role);
  }
}

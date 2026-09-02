import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { GithubService } from './github.service';
import { CreateGithubDto } from './dto/create-github.dto';
import { UpdateGithubDto } from './dto/update-github.dto';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';

@Controller('github')
@UseGuards(JwtAuthGuard)
export class GithubController {
  constructor(private readonly githubService: GithubService) {}

  
  // ============================================
  // ПОЛУЧИТЬ ИНФОРМАЦИЮ О РЕПОЗИТОРИИ
  // ============================================
  @Get('repo/:owner/:repo')
  async getRepoInfo(
    @Param('owner') owner: string,
    @Param('repo') repo: string,
  ) {
    return this.githubService.getRepoInfo(owner, repo);
  }

  // ============================================
  // ПОЛУЧИТЬ КОММИТЫ
  // ============================================
  @Get('repo/:owner/:repo/commits')
  async getCommits(
    @Param('owner') owner: string,
    @Param('repo') repo: string,
    @Query('limit') limit?: string,
  ) {
    return this.githubService.getCommits(owner, repo, limit ? parseInt(limit) : 20);
  }

  // ============================================
  // ПОЛУЧИТЬ PULL REQUESTS
  // ============================================
  @Get('repo/:owner/:repo/pulls')
  async getPullRequests(
    @Param('owner') owner: string,
    @Param('repo') repo: string,
    @Query('state') state?: 'open' | 'closed' | 'all',
    @Query('limit') limit?: string,
  ) {
    return this.githubService.getPullRequests(
      owner,
      repo,
      state || 'all',
      limit ? parseInt(limit) : 20,
    );
  }

  // ============================================
  // ПОЛУЧИТЬ СТАТИСТИКУ РЕПОЗИТОРИЯ
  // ============================================
  @Get('repo/:owner/:repo/stats')
  async getRepoStats(
    @Param('owner') owner: string,
    @Param('repo') repo: string,
  ) {
    return this.githubService.getRepoStats(owner, repo);
  }

  // ============================================
  // ПОЛУЧИТЬ ВЕТКИ
  // ============================================
  @Get('repo/:owner/:repo/branches')
  async getBranches(
    @Param('owner') owner: string,
    @Param('repo') repo: string,
  ) {
    return this.githubService.getBranches(owner, repo);
  }

  // ============================================
  // ПОЛУЧИТЬ ВСЕ ДАННЫЕ ПРОЕКТА (комплексный запрос)
  // ============================================
  @Get('repo/:owner/:repo/full')
  async getFullRepoData(
    @Param('owner') owner: string,
    @Param('repo') repo: string,
  ) {
    return this.githubService.getFullRepoData(owner, repo);
  }
}

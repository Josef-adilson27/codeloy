import { Injectable, NotFoundException } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class GithubService {
  private readonly apiUrl = 'https://api.github.com';

  // ============================================
  // ПЕРЕИСПОЛЬЗУЕМЫЙ МЕТОД ДЛЯ ОБРАБОТКИ ЗАПРОСОВ
  // ============================================
  private async request<T>(
    url: string,
    options?: {
      params?: Record<string, any>;
      headers?: Record<string, string>;
    },
  ): Promise<T> {
    try {
      const response = await axios.get(url, {
        params: options?.params,
        headers: {
          Accept: 'application/vnd.github.v3+json',
          'User-Agent': 'TeamUp-Dev-App',
          ...options?.headers,
        },
      });
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as {
        response?: {
          status?: number;
          config?: {
            url?: string;
          };
        };
      };

      if (axiosError.response?.status === 404) {
        throw new NotFoundException(
          `Ресурс не найден: ${axiosError.response?.config?.url || ''}`,
        );
      }
      throw error;
    }
  }

  // ============================================
  // ПОЛУЧИТЬ ИНФОРМАЦИЮ О РЕПОЗИТОРИИ
  // ============================================
  async getRepoInfo(owner: string, repo: string) {
    return this.request(`${this.apiUrl}/repos/${owner}/${repo}`);
  }

  // ============================================
  // ПОЛУЧИТЬ КОММИТЫ
  // ============================================
  async getCommits(owner: string, repo: string, limit: number = 20) {
    const data = await this.request<any[]>(
      `${this.apiUrl}/repos/${owner}/${repo}/commits`,
      { params: { per_page: limit } },
    );

    return data.map((commit: any) => ({
      sha: commit.sha,
      message: commit.commit.message,
      author: commit.commit.author?.name || commit.author?.login || 'Unknown',
      authorAvatar: commit.author?.avatar_url || null,
      date: commit.commit.author?.date,
      url: commit.html_url,
    }));
  }

  // ============================================
  // ПОЛУЧИТЬ PULL REQUESTS
  // ============================================
  async getPullRequests(
    owner: string,
    repo: string,
    state: 'open' | 'closed' | 'all' = 'all',
    limit: number = 20,
  ) {
    const data = await this.request<any[]>(
      `${this.apiUrl}/repos/${owner}/${repo}/pulls`,
      {
        params: {
          state,
          per_page: limit,
          sort: 'updated',
          direction: 'desc',
        },
      },
    );

    return data.map((pr: any) => ({
      id: pr.id,
      number: pr.number,
      title: pr.title,
      author: pr.user?.login || 'Unknown',
      authorAvatar: pr.user?.avatar_url || null,
      state: pr.state,
      merged: pr.merged_at !== null,
      mergedAt: pr.merged_at,
      createdAt: pr.created_at,
      url: pr.html_url,
      additions: pr.additions,
      deletions: pr.deletions,
      commits: pr.commits,
    }));
  }

  // ============================================
  // ПОЛУЧИТЬ СТАТИСТИКУ РЕПОЗИТОРИЯ
  // ============================================
  async getRepoStats(owner: string, repo: string) {
    const [commits, pulls, contributors] = await Promise.all([
      this.getCommits(owner, repo, 50),
      this.getPullRequests(owner, repo, 'all', 50),
      this.request<any[]>(
        `${this.apiUrl}/repos/${owner}/${repo}/contributors`,
        { params: { per_page: 10 } },
      ),
    ]);

    const authors: Record<string, { commits: number; avatar: string }> = {};
    commits.forEach((c: any) => {
      if (!authors[c.author]) {
        authors[c.author] = { commits: 0, avatar: c.authorAvatar };
      }
      authors[c.author].commits++;
    });

    return {
      totalCommits: commits.length,
      totalPRs: pulls.length,
      openPRs: pulls.filter((p: any) => p.state === 'open').length,
      mergedPRs: pulls.filter((p: any) => p.merged).length,
      closedPRs: pulls.filter((p: any) => p.state === 'closed' && !p.merged)
        .length,
      authors: Object.entries(authors).map(([name, data]) => ({
        name,
        commits: data.commits,
        avatar: data.avatar,
      })),
      contributors: contributors.map((c: any) => ({
        login: c.login,
        avatar: c.avatar_url,
        contributions: c.contributions,
      })),
      lastCommit: commits[0] || null,
    };
  }

  // ============================================
  // ПОЛУЧИТЬ ВЕТКИ
  // ============================================
  async getBranches(owner: string, repo: string) {
    const data = await this.request<any[]>(
      `${this.apiUrl}/repos/${owner}/${repo}/branches`,
      { params: { per_page: 20 } },
    );

    return data.map((branch: any) => ({
      name: branch.name,
      commit: branch.commit.sha,
      protected: branch.protected,
    }));
  }

  // ============================================
  // ПОЛУЧИТЬ ВСЕ ДАННЫЕ (комплексный запрос)
  // ============================================
  async getFullRepoData(owner: string, repo: string) {
    const [info, stats, branches] = await Promise.all([
      this.getRepoInfo(owner, repo),
      this.getRepoStats(owner, repo),
      this.getBranches(owner, repo),
    ]);

    return {
     info,
      stats,
      branches,
    };
  }

}
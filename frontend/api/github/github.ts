import { toast } from "sonner";
import {
  GitHubBranch,
  GitHubCommit,
  GitHubFullRepoData,
  GitHubPullRequest,
  GitHubRepoInfo,
  GitHubStats,
} from "./gh_types";
import {baseApi} from "../base_api/base_api"

class GitHubApi {
   private readonly baseApi: typeof baseApi;
    
    constructor() {
      this.baseApi = baseApi
    }

  // ============================================
  // 1. ПОЛУЧИТЬ ИНФОРМАЦИЮ О РЕПОЗИТОРИИ
  // ============================================
  getRepoInfo = async (owner: string, repo: string): Promise<GitHubRepoInfo> => {
    return this.baseApi.request(`/api/github/repo/${owner}/${repo}`);
  };

  // ============================================
  // 2. ПОЛУЧИТЬ КОММИТЫ
  // ============================================
  getCommits = async (
    owner: string,
    repo: string,
    limit: number = 20
  ): Promise<GitHubCommit[]> => {
    return this.baseApi.request(
      `/api/github/repo/${owner}/${repo}/commits?limit=${limit}`
    );
  };

  // ============================================
  // 3. ПОЛУЧИТЬ PULL REQUESTS
  // ============================================
  getPullRequests = async (
    owner: string,
    repo: string,
    state: 'open' | 'closed' | 'all' = 'all',
    limit: number = 20
  ): Promise<GitHubPullRequest[]> => {
    return this.baseApi.request(
      `/api/github/repo/${owner}/${repo}/pulls?state=${state}&limit=${limit}`
    );
  };

  // ============================================
  // 4. ПОЛУЧИТЬ СТАТИСТИКУ
  // ============================================
  getRepoStats = async (owner: string, repo: string): Promise<GitHubStats> => {
    return this.baseApi.request(`/api/github/repo/${owner}/${repo}/stats`);
  };

  // ============================================
  // 5. ПОЛУЧИТЬ ВЕТКИ
  // ============================================
  getBranches = async (owner: string, repo: string): Promise<GitHubBranch[]> => {
    return this.baseApi.request(`/api/github/repo/${owner}/${repo}/branches`);
  };

  // ============================================
  // 6. ПОЛУЧИТЬ ВСЕ ДАННЫЕ (комплексный запрос)
  // ============================================
  getFullRepoData = async (
    owner: string,
    repo: string
  ): Promise<GitHubFullRepoData> => {
    return this.baseApi.request(`/api/github/repo/${owner}/${repo}/full`);
  };
}

// ============================================
// ЭКСПОРТ ЭКЗЕМПЛЯРА
// ============================================
export const githubApi = new GitHubApi();
// hooks/useGitHub.ts
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import {
  GitHubBranch,
  GitHubCommit,
  GitHubFullRepoData,
  GitHubPullRequest,
  GitHubRepoInfo,
  GitHubStats,
} from "./gh_types";
import { githubApi } from "./github";

// ============================================
// 1. ПОЛУЧИТЬ ИНФОРМАЦИЮ О РЕПОЗИТОРИИ
// ============================================
export function useGitHubRepoInfo(
  owner: string,
  repo: string,
  options?: UseQueryOptions<GitHubRepoInfo>,
) {
  return useQuery<GitHubRepoInfo>({
    queryKey: ["github", "repo", owner, repo],
    queryFn: () => githubApi.getRepoInfo(owner, repo),
    enabled: !!owner && !!repo,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

// ============================================
// 2. ПОЛУЧИТЬ КОММИТЫ
// ============================================
export function useGitHubCommits(
  owner: string,
  repo: string,
  limit: number = 20,
  options?: UseQueryOptions<GitHubCommit[]>,
) {
  return useQuery<GitHubCommit[]>({
    queryKey: ["github", "commits", owner, repo, limit],
    queryFn: () => githubApi.getCommits(owner, repo, limit),
    enabled: !!owner && !!repo,
    staleTime: 2 * 60 * 1000,
    ...options,
  });
}

// ============================================
// 3. ПОЛУЧИТЬ PULL REQUESTS
// ============================================
export function useGitHubPullRequests(
  owner: string,
  repo: string,
  state: "open" | "closed" | "all" = "all",
  limit: number = 20,
  options?: UseQueryOptions<GitHubPullRequest[]>,
) {
  return useQuery<GitHubPullRequest[]>({
    queryKey: ["github", "pulls", owner, repo, state, limit],
    queryFn: () => githubApi.getPullRequests(owner, repo, state, limit),
    enabled: !!owner && !!repo,
    staleTime: 2 * 60 * 1000,
    ...options,
  });
}

// ============================================
// 4. ПОЛУЧИТЬ СТАТИСТИКУ
// ============================================
export function useGitHubStats(
  owner: string,
  repo: string,
  options?: UseQueryOptions<GitHubStats>,
) {
  return useQuery<GitHubStats>({
    queryKey: ["github", "stats", owner, repo],
    queryFn: () => githubApi.getRepoStats(owner, repo),
    enabled: !!owner && !!repo,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

// ============================================
// 5. ПОЛУЧИТЬ ВЕТКИ
// ============================================
export function useGitHubBranches(
  owner: string,
  repo: string,
  options?: UseQueryOptions<GitHubBranch[]>,
) {
  return useQuery<GitHubBranch[]>({
    queryKey: ["github", "branches", owner, repo],
    queryFn: () => githubApi.getBranches(owner, repo),
    enabled: !!owner && !!repo,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

// ============================================
// 6. ПОЛУЧИТЬ ВСЕ ДАННЫЕ (комплексный запрос)
// ============================================
export function useGitHubFullRepoData(
  owner: string,
  repo: string,
  options?: UseQueryOptions<GitHubFullRepoData>,
) {
  return useQuery<GitHubFullRepoData>({
    queryKey: ["github", "full", owner, repo],
    queryFn: () => githubApi.getFullRepoData(owner, repo),
    enabled: !!owner && !!repo,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}
// types/github.types.ts
export type GitHubRepoInfo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  language: string | null;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  license: {
    name: string;
  } | null;
  html_url: string;
  default_branch: string;
};

export type GitHubCommit = {
  sha: string;
  message: string;
  author: string;
  authorAvatar: string | null;
  date: string;
  url: string;
};

export type GitHubPullRequest = {
  id: number;
  number: number;
  title: string;
  author: string;
  authorAvatar: string | null;
  state: 'open' | 'closed';
  merged: boolean;
  mergedAt: string | null;
  createdAt: string;
  url: string;
  additions: number;
  deletions: number;
  commits: number;
};

export type GitHubStats = {
  totalCommits: number;
  totalPRs: number;
  openPRs: number;
  mergedPRs: number;
  closedPRs: number;
  authors: {
    name: string;
    commits: number;
    avatar: string | null;
  }[];
  contributors: {
    login: string;
    avatar: string;
    contributions: number;
    type: string;
  }[];
  lastCommit: GitHubCommit | null;
};

export type GitHubBranch = {
  name: string;
  commit: string;
  protected: boolean;
};

export type GitHubFullRepoData = {
  info: {
    name: string;
    fullName: string;
    description: string | null;
    stars: number;
    forks: number;
    watchers: number;
    openIssues: number;
    language: string | null;
    createdAt: string;
    updatedAt: string;
    pushedAt: string;
    license: string | null;
  };
  stats: GitHubStats;
  branches: GitHubBranch[];
};
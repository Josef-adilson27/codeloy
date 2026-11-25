import type {  User, UserLevel, UserRole } from "@/api/auth/types";
import { ProjectStatus } from "../project/types";

export type AdminUserStatusFilter = "ALL" | "ACTIVE" | "BLOCKED";
export type AdminUserSortField =
  | "joinedAt"
  | "rating"
  | "name"
  | "completedProjectsCount";
export type AdminProjectSortField = "createdAt" | "rating" | "progress" | "name";
export type AdminVacancySortField = "createdAt" | "count";
export type SortOrder = "asc" | "desc";

export interface AdminDashboardOverview {
  totalUsers: number;
  activeUsers: number;
  blockedUsers: number;
  newUsersLast7Days: number;
  totalProjects: number;
  activeProjects: number;
  newProjectsLast7Days: number;
  totalVacancies: number;
  openVacancies: number;
  openPositionsCount: number;

  totalIdeas: number;
  totalArticles: number;
}


export interface AdminProjectTeamlead {
  id: string;
  name: string;
  avatar: string;
  email?: string;
}

export interface AdminProjectItem {
  id: string;
  name: string;
  description: string;
  area: string;
  status: ProjectStatus | "ARCHIVED";
  pauseReason: string | null;
  techStack: string[];
  maxTeamCount: number;
  currentTeamCount: number;
  rating: number;
  progress: number;
  tasksTotal: number;
  tasksCompleted: number;
  githubUrl: string;
  liveUrl: string | null;
  requiredRolesCount: number;
  createdAt: string;
  updatedAt: string;
  teamlead: AdminProjectTeamlead | null;
}

export interface AdminVacancyItem {
  id: string;
  position: string;
  level: UserLevel | "LEAD" | "ARCHTECT";
  techStack: string[];
  count: number;
  filledCount: number;
  isOpen: boolean;
  requirements: string | null;
  projectId: string;
  projectName: string;
  projectStatus: ProjectStatus | "ARCHIVED";
  teamlead: AdminProjectTeamlead | null;
  createdAt: string;
}

export interface AdminDashboardStatsResponse {
  overview: AdminDashboardOverview;
  rolesBreakdown: Record<UserRole, number>;
  projectStatusBreakdown: {
    ACTIVE: number;
    PAUSED: number;
    COMPLETED: number;
    ARCHIVED: number;
  };
  recentUsers: User[];
  recentProjects: Array<{
    id: string;
    name: string;
    area: string;
    status: ProjectStatus | "ARCHIVED";
    progress: number;
    rating: number;
    currentTeamCount: number;
    maxTeamCount: number;
    createdAt: string;
    teamlead: AdminProjectTeamlead | null;
  }>;
}

export interface PaginatedAdminResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetAdminUsersParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: UserRole;
  status?: AdminUserStatusFilter;
  tech?: string[];
  sortBy?: AdminUserSortField;
  sortOrder?: SortOrder;
}

export interface GetAdminProjectsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: ProjectStatus | "ARCHIVED";
  tech?: string[];
  sortBy?: AdminProjectSortField;
  sortOrder?: SortOrder;
}

export interface GetAdminVacanciesParams {
  page?: number;
  limit?: number;
  search?: string;
  level?: UserLevel | "LEAD" | "ARCHTECT";
  onlyOpen?: boolean;
  sortBy?: AdminVacancySortField;
  sortOrder?: SortOrder;
}

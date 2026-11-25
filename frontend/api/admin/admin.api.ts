import type { User, UserRole } from "@/api/auth/types";
import { baseApi } from "../base_api/base_api";
import { buildQuery } from "../utils/buildQuery";
import type {
  AdminDashboardStatsResponse,
  AdminProjectItem,
  AdminVacancyItem,
  GetAdminProjectsParams,
  GetAdminUsersParams,
  GetAdminVacanciesParams,
  PaginatedAdminResponse,
} from "./types";
import { ProjectStatus } from "../project/types";

class AdminApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getDashboardStats = async (): Promise<AdminDashboardStatsResponse> => {
    return this.baseApi.request<AdminDashboardStatsResponse>(
      "/api/admin/dashboard",
      { method: "GET" },
    );
  };

  getUsers = async (
    params: GetAdminUsersParams = {},
  ): Promise<PaginatedAdminResponse<User>> => {
    const query = buildQuery(params);
    return this.baseApi.request<PaginatedAdminResponse<User>>(
      `/api/admin/users${query}`,
      { method: "GET" },
    );
  };

  updateUserRole = async (
    id: string,
    role: UserRole,
  ): Promise<User> => {
    return this.baseApi.request<User>(`/api/admin/users/${id}/role`, {
      method: "PATCH",
      body: JSON.stringify({ role }),
    });
  };

  blockUser = async (id: string): Promise<User> => {
    return this.baseApi.request<User>(`/api/admin/users/${id}/block`, {
      method: "PATCH",
    });
  };

  unblockUser = async (id: string): Promise<User> => {
    return this.baseApi.request<User>(
      `/api/admin/users/${id}/unblock`,
      { method: "PATCH" },
    );
  };

  deleteUser = async (
    id: string,
  ): Promise<{ success: boolean; id: string }> => {
    return this.baseApi.request<{ success: boolean; id: string }>(
      `/api/admin/users/${id}`,
      { method: "DELETE" },
    );
  };

  getProjects = async (
    params: GetAdminProjectsParams = {},
  ): Promise<PaginatedAdminResponse<AdminProjectItem>> => {
    const query = buildQuery(params);
    return this.baseApi.request<PaginatedAdminResponse<AdminProjectItem>>(
      `/api/admin/projects${query}`,
      { method: "GET" },
    );
  };

  updateProjectStatus = async (
    id: string,
    status: ProjectStatus | "ARCHIVED",
    pauseReason?: string,
  ): Promise<AdminProjectItem> => {
    return this.baseApi.request<AdminProjectItem>(
      `/api/admin/projects/${id}/status`,
      {
        method: "PATCH",
        body: JSON.stringify({ status, pauseReason }),
      },
    );
  };

  deleteProject = async (
    id: string,
  ): Promise<{ success: boolean; id: string }> => {
    return this.baseApi.request<{ success: boolean; id: string }>(
      `/api/admin/projects/${id}`,
      { method: "DELETE" },
    );
  };

  getVacancies = async (
    params: GetAdminVacanciesParams = {},
  ): Promise<PaginatedAdminResponse<AdminVacancyItem>> => {
    const query = buildQuery(params);
    return this.baseApi.request<PaginatedAdminResponse<AdminVacancyItem>>(
      `/api/admin/vacancies${query}`,
      { method: "GET" },
    );
  };

  deleteVacancy = async (
    id: string,
  ): Promise<{ success: boolean; id: string }> => {
    return this.baseApi.request<{ success: boolean; id: string }>(
      `/api/admin/vacancies/${id}`,
      { method: "DELETE" },
    );
  };
}

export const adminApi = new AdminApi();

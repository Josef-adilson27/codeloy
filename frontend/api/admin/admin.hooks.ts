import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import { toast } from "sonner";
import type {  User, UserRole } from "@/api/auth/types";

import type {
  AdminDashboardStatsResponse,
  AdminProjectItem,

  AdminVacancyItem,
  GetAdminProjectsParams,
  GetAdminUsersParams,
  GetAdminVacanciesParams,
  PaginatedAdminResponse,
} from "./types";
import { adminApi } from "./admin.api";
import { ProjectStatus } from "../project/types";

export const adminKeys = {
  all: ["admin"] as const,
  dashboard: () => ["admin", "dashboard"] as const,
  users: (params: GetAdminUsersParams) => ["admin", "users", params] as const,
  projects: (params: GetAdminProjectsParams) =>
    ["admin", "projects", params] as const,
  vacancies: (params: GetAdminVacanciesParams) =>
    ["admin", "vacancies", params] as const,
};

export const useAdminDashboardStats = (): UseQueryResult<
  AdminDashboardStatsResponse,
  Error
> => {
  return useQuery({
    queryKey: adminKeys.dashboard(),
    queryFn: () => adminApi.getDashboardStats(),
    staleTime: 30_000,
  });
};

export const useAdminUsers = (
  params: GetAdminUsersParams,
  enabled = true,
): UseQueryResult<PaginatedAdminResponse<User>, Error> => {
  return useQuery({
    queryKey: adminKeys.users(params),
    queryFn: () => adminApi.getUsers(params),
    enabled,
    staleTime: 20_000,
    placeholderData: (prev) => prev,
  });
};

export const useAdminProjects = (
  params: GetAdminProjectsParams,
  enabled = true,
): UseQueryResult<PaginatedAdminResponse<AdminProjectItem>, Error> => {
  return useQuery({
    queryKey: adminKeys.projects(params),
    queryFn: () => adminApi.getProjects(params),
    enabled,
    staleTime: 20_000,
    placeholderData: (prev) => prev,
  });
};

export const useAdminVacancies = (
  params: GetAdminVacanciesParams,
  enabled = true,
): UseQueryResult<PaginatedAdminResponse<AdminVacancyItem>, Error> => {
  return useQuery({
    queryKey: adminKeys.vacancies(params),
    queryFn: () => adminApi.getVacancies(params),
    enabled,
    staleTime: 20_000,
    placeholderData: (prev) => prev,
  });
};

export const useAdminUpdateUserRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) =>
      adminApi.updateUserRole(id, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
      toast.success("Роль пользователя обновлена");
    },
  });
};

export const useAdminToggleUserBlock = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, block }: { id: string; block: boolean }) =>
      block ? adminApi.blockUser(id) : adminApi.unblockUser(id),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
      toast.success(
        variables.block
          ? "Пользователь заблокирован"
          : "Пользователь разблокирован",
      );
    },
  });
};

export const useAdminDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminApi.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
      toast.success("Пользователь удалён");
    },
  });
};

export const useAdminUpdateProjectStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
      pauseReason,
    }: {
      id: string;
      status: ProjectStatus | "ARCHIVED";
      pauseReason?: string;
    }) => adminApi.updateProjectStatus(id, status, pauseReason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
      toast.success("Статус проекта обновлён");
    },
  });
};

export const useAdminDeleteProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminApi.deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
      toast.success("Проект удалён");
    },
  });
};

export const useAdminDeleteVacancy = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminApi.deleteVacancy(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
      toast.success("Вакансия удалена");
    },
  });
};

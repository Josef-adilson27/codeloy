/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQuery, useQueryClient, UseQueryResult } from "@tanstack/react-query";

import { toast } from "sonner";
import { GetFilteredProjects, Project, ProjectUpdate, UserProjectResponse } from "./types";
import { projectsApi } from "./project_api";
import { authKeys, projectKeys } from "../react-query-keys";

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      queryClient.invalidateQueries({ queryKey: projectKeys.all() });
      toast.success("Проект успешно создан!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка при создании проекта");
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      data,
      projectId,
    }: {
      data: ProjectUpdate;
      projectId: string;
    }) => projectsApi.updateProject(data, projectId),

    onSuccess: (data, variables) => {
      queryClient.setQueryData<UserProjectResponse | undefined>(
        projectKeys.byId(variables.projectId),
        (old) => (old ? { ...old, project: data } : old),
      );
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      queryClient.invalidateQueries({ queryKey: projectKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(variables.projectId),
      });
      queryClient.invalidateQueries({
        queryKey: projectKeys.byId(variables.projectId),
      });

      toast.success("Проект успешно обновлен!");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Ошибка при обновлении проекта");
      console.error("❌ Update project error:", error);
    },
  });
}

export function useTeamleadSetRatingForDeveloper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.teamleadSetRatingForDeveloper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useGetCurrentUserProjects() {
  return useQuery({
    queryKey: projectKeys.currentUserProjects(),
    queryFn: projectsApi.getCurrentUserProjects,
    staleTime: 0, //
    gcTime: 0, //
    refetchOnMount: true, //
    refetchOnWindowFocus: true, //
  });
}

//////////
export function useCreatePersonalProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectsApi.createPersonalProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.personalAll() });
      toast.success("Проект добавлен");
    },
    onError: (error: any) =>
      toast.error(error?.message || "Не удалось добавить проект"),
  });
}

export function useGetPersonalProjects() {
  return useQuery({
    queryKey: projectKeys.personalAll(),
    queryFn: () => projectsApi.getPersonalProjects(),
    staleTime: 5 * 60_000,
  });
}

export function useGetPersonalProjectsByUserId(userId: string) {
  return useQuery({
    queryKey: projectKeys.personalByUser(userId),
    queryFn: () => projectsApi.getPersonalProjectsByUserId(userId),
    enabled: Boolean(userId),
    staleTime: 5 * 60_000,
  });
}

export function useUpdatePersonalProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectsApi.updatePersonalProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.personalAll() });
      toast.success("Проект обновлён");
    },
    onError: (error: any) =>
      toast.error(error?.message || "Не удалось обновить проект"),
  });
}

export function useDeletePersonalProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectsApi.deletePersonalProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.personalAll() });
      toast.success("Проект удалён");
    },
    onError: (error: any) =>
      toast.error(error?.message || "Не удалось удалить проект"),
  });
}
//////////////
export function useChangeProjectsStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectsApi.changeProjectsStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      toast.success("Успешно!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useGetProjectsByFilters(
  activeTab: string,
  filters?: GetFilteredProjects,
  page: number = 1,
  limit: number = 10,
) {
  return useQuery<{
    projects: Project[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }>({
    queryKey: projectKeys.filtered(activeTab, filters, page, limit),
    queryFn: () =>
      projectsApi.getProjectsByFilters({
        ...filters,
        page,
        limit,
      }),
    placeholderData: (previousData) => previousData,
    staleTime: 5 * 60 * 1000,
  });
}


export function useKickOutUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.kickOutUserFromProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detailRoot() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      toast.info("Пользователь исключен");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useLeavePorjectAsDevelope() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.leaveProjectAsDeveloper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detailRoot() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      toast.info("Вы ушли из проекта");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useLeavePorjectAsTeamlead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.leaveProjectAsTeamlead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detailRoot() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      toast.info("Вы ушли из проекта");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function UseCreateProjectLink() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.createLink,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      toast.success("Успешно!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export const UseDeleteProjectLink = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => projectsApi.deleteLink(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      toast.success("Ссылка успешно удалена! ");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Ошибка при удалении ссылки");
      console.error(" Delete link error:", error);
    },
  });
};

export function useGetProjectById(
  id: string,
): UseQueryResult<Project, Error> {
  return useQuery<Project, Error>({
    queryKey: projectKeys.all(),
    queryFn: () => projectsApi.getProjectById(id),
    staleTime: 0,
    gcTime: 60 * 1000,
    refetchOnMount: 'always',
    enabled: !!id,
  });
}

export function useGetDetailedProjectById(
  id: string,
): UseQueryResult<UserProjectResponse, Error> {
  return useQuery<UserProjectResponse, Error>({
    queryKey: projectKeys.byId(id),
    queryFn: () => projectsApi.getDetailedProjectById(id),
    staleTime: 0,
    gcTime: 60 * 1000,
    refetchOnMount: 'always',
    enabled: !!id,
  });
}

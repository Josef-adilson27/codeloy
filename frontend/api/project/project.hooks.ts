import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "./project_api";
import { toast } from "sonner";
import {
  GetFilteredProjects,
  Project,
  ProjectUpdate,
} from "./types";
import { PersonalProjectFormValues } from "@/schemas/personal-project.schema";


export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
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
      queryClient.setQueryData(["get_project_by_Id", variables.projectId], data);
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({
        queryKey: ["project", variables.projectId],
      });
      queryClient.invalidateQueries({
        queryKey: ["get_project_by_Id", variables.projectId],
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
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useGetCurrentUserProjects() {
  return useQuery({
    queryKey: ["get_user_projects"],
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
      queryClient.invalidateQueries({ queryKey: ["personal_projects"] });
      toast.success("Проект добавлен");
    },
    onError: (error: any) =>
      toast.error(error?.message || "Не удалось добавить проект"),
  });
}

export function useGetPersonalProjects() {
  return useQuery({
    queryKey: ["personal_projects"],
    queryFn: () => projectsApi.getPersonalProjects(),
    staleTime: 5 * 60_000,
  });
}

export function useGetPersonalProjectsByUserId(userId: string) {
  return useQuery({
    queryKey: ["personal_projects", "user", userId],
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
      queryClient.invalidateQueries({ queryKey: ["personal_projects"] });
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
      queryClient.invalidateQueries({ queryKey: ["personal_projects"] });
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
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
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
    queryKey: [
      "projects",
      filters,
      page,
      limit,
      {
        enabled: activeTab === "projects",
      },
    ],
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

export function useGetProjectById(id: string) {
  return useQuery<Project>({
    queryKey: ["get_project_by_Id", id],
    queryFn: () => projectsApi.getProjectById(id),
    staleTime: 0,
    gcTime: 60 * 1000,
    refetchOnMount: "always",
    enabled: !!id,
  });
}

export function useKickOutUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectsApi.kickOutUserFromProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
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
      queryClient.invalidateQueries({ queryKey: ["project"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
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
      queryClient.invalidateQueries({ queryKey: ["project"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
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
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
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
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
      toast.success("Ссылка успешно удалена! ");
    },

    onError: (error: Error) => {
      toast.error(error.message || "Ошибка при удалении ссылки");
      console.error(" Delete link error:", error);
    },
  });
};

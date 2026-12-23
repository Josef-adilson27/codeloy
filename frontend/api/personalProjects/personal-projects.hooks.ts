import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { authKeys, projectKeys, userKeys } from "../react-query-keys";
import { personalProjectsApi } from "./personal-projects.api";
import {
  CreatePersonalProjectDto,
  PersonalProjectResponse,
  UpdatePersonalProjectDto,
} from "./types";

export const useGetUserPersonalProjects = (
  userId?: string,
  options?: { enabled?: boolean },
): UseQueryResult<PersonalProjectResponse[], Error> => {
  return useQuery({
    queryKey: projectKeys.personalByUser(userId ?? ""),
    queryFn: () => personalProjectsApi.getByUser(userId!),
    enabled: Boolean(userId) && (options?.enabled ?? true),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};

export const useGetPersonalProjectById = (
  id: string,
): UseQueryResult<PersonalProjectResponse, Error> => {
  return useQuery({
    queryKey: projectKeys.personalDetail(id),
    queryFn: () => personalProjectsApi.getById(id),
    enabled: Boolean(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};

export const useCreatePersonalProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePersonalProjectDto) =>
      personalProjectsApi.create(data),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.personalAll() });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      if (created.userId) {
        queryClient.invalidateQueries({
          queryKey: userKeys.byId(created.userId),
        });
      }
      toast.success("Личный проект добавлен");
    },
  });
};

export const useUpdatePersonalProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdatePersonalProjectDto;
    }) => personalProjectsApi.update(id, data),
    onSuccess: (updated, variables) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.personalAll() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.personalDetail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      if (updated.userId) {
        queryClient.invalidateQueries({
          queryKey: userKeys.byId(updated.userId),
        });
      }
      toast.success("Личный проект обновлён");
    },
  });
};

export const useDeletePersonalProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => personalProjectsApi.remove(id),
    onSuccess: (_res, id) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.personalAll() });
      queryClient.removeQueries({ queryKey: projectKeys.personalDetail(id) });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      toast.success("Личный проект удалён");
    },
  });
};
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "./user";
import { User, UserRole } from "../auth/types";
import {
  GetFilteredUsers,
} from "./types";
import { authKeys, userKeys } from "../react-query-keys";
import { isApiError } from "../base_api/base_api";



export function useGetUsersByFilters(
  activeTab: string,
  filters?: GetFilteredUsers,
  page: number = 1,
  limit: number = 10,
  options?: { enabled?: boolean },
) {
  const enabled = options?.enabled ?? activeTab === "users";

  return useQuery<{
    users: User[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    myRank?: number | null;
    myRating?: number | null;
  }>({
    queryKey: userKeys.filtered(filters, page, limit),
    queryFn: () =>
      usersApi.getUsersByFilters({
        ...filters,
        page,
        limit,
      }),
    enabled,
    placeholderData: (previousData) => previousData,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

export function useGetUserById(id: string) {
  return useQuery({
    queryKey: userKeys.byId(id),
    queryFn: () => usersApi.getUserById(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
    enabled: !!id,
  });
}

export function useGetUserByName(data: { username: string; role?: UserRole }) {
  const trimmedUsername = data.username.trim();
  return useQuery({
    queryKey: userKeys.byName(trimmedUsername, data.role),
    queryFn: () =>
      usersApi.getUserByName({ ...data, username: trimmedUsername }),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
    enabled: Boolean(trimmedUsername),
    retry: (failureCount, error) =>
      !(isApiError(error) && error.status === 404) && failureCount < 1,
  });
}

export function UseGetUserNotifications() {
  return useQuery({
    queryKey: userKeys.notifications(),
    queryFn: usersApi.getUserNotifications,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateUserProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.updateUserProfile,
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(
        authKeys.currentUser(),
        (old: { user?: User } | undefined) =>
          old
            ? { ...old, user: { ...old.user, ...updatedUser } }
            : { user: updatedUser },
      );
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
    },
  });
}

export function useDeleteUserAccount() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.deleteUserAccount,
    onSuccess: (updatedUser) => {},
  });
}


export const useCreateExperience = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.createExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.experienceAll() });
    },
  });
};

export function useUpdateExperience() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.updateExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.experienceAll() });
    },
  });
}

export function useDeleteExperience() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.deleteExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.experienceAll() });
    },
  });
}

export function useGetCurrentUserExperienceList() {
  return useQuery({
    queryKey: userKeys.experienceAll(),
    queryFn: () => usersApi.getCurrentUserExperienceList(),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
  });
}

export function useGetUserExperienceList(userId: string) {
  return useQuery({
    queryKey: userKeys.experienceByUser(userId),
    queryFn: () => usersApi.getUserExperienceList(userId),
    enabled: Boolean(userId),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
  });
}

export function useGetExperienceById(id: string) {
  return useQuery({
    queryKey: userKeys.experienceDetail(id),
    queryFn: () => usersApi.getExperienceById(id),
    enabled: Boolean(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
    retry: (failureCount, error) =>
      !(isApiError(error) && error.status === 404) && failureCount < 1,
  });
}


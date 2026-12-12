import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "./user";
import { User, UserRole } from "../auth/types";
import {
  GetFilteredUsers,
} from "./types";
import { authKeys, userKeys } from "../react-query-keys";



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
  return useQuery({
    queryKey: userKeys.byName(data.username),
    queryFn: () => usersApi.getUserByName(data),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
    enabled: !!data.username,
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

export function useGetExperience() {
  return useQuery({
    queryKey: userKeys.experienceAll(),
    queryFn: () => usersApi.getExperience(),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
  });
}

export function useGetUserExperience(userId: string) {
  return useQuery({
    queryKey: userKeys.experienceByUser(userId),
    queryFn: () => usersApi.getUserExperience(userId),
    enabled: Boolean(userId),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
  });
}


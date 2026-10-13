import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


import { usersApi } from "./user";
import { User, UserRole } from "../auth/types";
import { GetFilteredUsers } from "./types";



export function useGetUsersByFilters(
  activeTab: string,
  filters?: GetFilteredUsers,
  page: number = 1,
  limit: number = 10,
) {
  return useQuery<{
    users: User[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }>({
    queryKey: [
      "users",
      filters,
      page,
      limit,
      {
        enabled: activeTab === "users",
      },
    ],
    queryFn: () =>
      usersApi.getUsersByFilters({
        ...filters,
        page,
        limit,
      }),
    placeholderData: (previousData) => previousData,
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 5000,
  });
}

export function useGetUserById(id: string) {
  return useQuery({
    queryKey: ["find_user_by_id", id],
    queryFn: () => usersApi.getUserById(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
    enabled: !!id,
  });
}

export function useGetUserByName(data: { username: string; role?: UserRole }) {
  return useQuery({
    queryKey: ["find_user_by_name", data.username],
    queryFn: () => usersApi.getUserByName(data),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
    enabled: !!data.username,
  });
}

export function UseGetUserNotifications() {
  return useQuery({
    queryKey: ["get_user_notifications"],
    queryFn: usersApi.getUserNotifications,
    staleTime: 5 * 60 * 1000,
  });
}


export function useUpdateUserProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.updateUserProfile,
    onSuccess: (updatedUser) => {
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.setQueryData(["currentUser"], updatedUser);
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


export function useUserVideos() {
  return useQuery({
    queryKey: ["get_user_notifications"],
    queryFn: usersApi.getUserNotifications,
    staleTime: 5 * 60 * 1000,
  });
}
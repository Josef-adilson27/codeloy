import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserMarking } from "../marking/marking";
import { toast } from "sonner";

import { usersApi } from "./user";
import { User } from "../auth/types";
import { GetFilteredUsers } from "./types";

const marking = new UserMarking();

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
  });
}

export function useGetUserById(id: string) {
  return useQuery({
    queryKey: ["find_user_by_d"],
    queryFn: () => usersApi.getUserById(id),
    staleTime: 5 * 60 * 1000,
  });
}

export function UseGetUserNotifications() {
  return useQuery({
    queryKey: ["get_user_notifications"],
    queryFn: usersApi.getUserNotifications,
    staleTime: 5 * 60 * 1000,
  });
}

export function useTeamleadSetRatingForDeveloper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: marking.TeamleadSetRatingForDeveloper,
    onSuccess: (updatedUser) => {
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.setQueryData(["currentUser"], updatedUser);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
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

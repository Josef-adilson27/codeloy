import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationApi } from "./notification";
import { authKeys, notificationKeys } from "../react-query-keys";



export function useDeleteAllNotifications() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationApi.deleteAllNotifications(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
    }
  });
}

export function useDeleteNotification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (requestId: string) =>
      notificationApi.deleteNotification(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.all() });
    }
  });
}

export function useGetUserNotifications() {
  return useQuery({
    queryKey: notificationKeys.all(),
    queryFn: () => notificationApi.getUserNotifications(),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

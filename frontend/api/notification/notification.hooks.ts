import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationApi } from "./notification";



export function useDeleteAllNotifications() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationApi.deleteAllNotifications(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser"] })
    }
  });
}

export function useDeleteNotification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (requestId: string) =>
      notificationApi.deleteNotification(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    }
  });
}

export function useGetUserNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: () => notificationApi.getUserNotifications(),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

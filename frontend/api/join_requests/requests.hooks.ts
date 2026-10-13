import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { requests } from "./request";
import { toast } from "sonner";

export function useGetJoinRequests() {
  return useQuery({
    queryKey: ["join_requests"],
    queryFn: requests.getJoinRequest,
       staleTime: 0, // 👈 Данные сразу считаются устаревшими
    refetchOnMount: true, // 👈 Перезапрашивать при монтировании
    refetchOnWindowFocus: true, // 👈 Перезапрашивать при фокусе окна
    refetchOnReconnect: true, // 👈 Перезапрашивать при восстановлении сети
  });
}

export function useAcceptJoinRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (requestId: string) => requests.acceptJoinRequest(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project"] });
      queryClient.invalidateQueries({
        queryKey: ["join_requests"],
      });
      queryClient.invalidateQueries({ queryKey: ["project_participants"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
      toast.success("Пользоаватель принят!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useRejectJoinRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: requests.rejectJoinRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["join_requests"],
      });
      toast.info("Заявка отклонена");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useCreateProjectJoinRequestByDeveloper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: requests.createRequestByDeveloper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["join_request"] });
      toast.success("Заявка подана");
    },

  });
}


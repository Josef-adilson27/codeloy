import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { requests } from "./request";
import { toast } from "sonner";
import { joinRequestKeys, projectKeys } from "../react-query-keys";



export function useGetJoinRequests() {
  return useQuery({
    queryKey: joinRequestKeys.all(),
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
      queryClient.invalidateQueries({ queryKey: projectKeys.detailRoot() });
      queryClient.invalidateQueries({
        queryKey: joinRequestKeys.all(),
      });
      queryClient.invalidateQueries({ queryKey: projectKeys.participants() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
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
        queryKey: joinRequestKeys.all(),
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
      queryClient.invalidateQueries({ queryKey: joinRequestKeys.single() });
      toast.success("Заявка подана");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Не удалось подать заявку");
    },
  });
}


import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { invitings } from "./inviting";
import { toast } from "sonner";
import { joinInvitationKeys, projectKeys } from "../react-query-keys";


export function useGetJoinInvitations() {
  return useQuery({
    queryKey: joinInvitationKeys.all(),
    queryFn: invitings.getJoinInvitations,
  });
}

export function useAcceptInvitationByDeveloper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (requestId: string) =>
      invitings.acceptInvitationByDeveloper(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: joinInvitationKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.currentUserProjects(),
      });
      toast.success("Вы в проекте!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useRejectInvitationByDeveloper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: invitings.rejectInvitationByDeveloper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: joinInvitationKeys.all() });
      queryClient.invalidateQueries({
        queryKey: joinInvitationKeys.projectJoinRequest(),
      });
      toast.info("Заявка отклонена");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export function useCreateProjectJoinInvitationByTeamlead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: invitings.createJoinInvitationByTeamlead,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: joinInvitationKeys.projectJoinRequestsList(),
      });
      toast.success("Заявка подана");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { invitings } from "./inviting";
import { toast } from "sonner";

export function useGetJoinInvitations() {
  return useQuery({
    queryKey: ["join_invitations"],
    queryFn: invitings.getJoinInvitations,
  });
}

export function useAcceptInvitationByDeveloper() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (requestId: string) =>
      invitings.acceptInvitationByDeveloper(requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["join_invitations"] });
      queryClient.invalidateQueries({ queryKey: ["get_user_projects"] });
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
       queryClient.invalidateQueries({ queryKey: ["join_invitations"] });
      queryClient.invalidateQueries({ queryKey: ["project_join_request"] });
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
        queryKey: ["get_project_join_requests"],
      });
      toast.success("Заявка подана");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { projectVoteCommentsApi } from "./project_votes_comments.api";

export const useProjectCommentsById = (projectId: string) => {
  return useQuery({
    queryKey: ["project_comments", projectId],
    queryFn: () => projectVoteCommentsApi.getProjectCommentsById(projectId),
    enabled: !!projectId,
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000, // простое периодическое обновление, без оптимистики
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteCommentsApi.createComment,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["project_comments", variables.projectId],
      });
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteCommentsApi.updateComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project_comments"] });
    },
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) =>
      projectVoteCommentsApi.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project_comments"] });
    },
  });
};

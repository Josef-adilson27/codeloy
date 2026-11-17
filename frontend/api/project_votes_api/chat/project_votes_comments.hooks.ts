import { useMutation, useQuery, useQueryClient, UseQueryResult } from "@tanstack/react-query";
import { projectVoteCommentsApi } from "./project_votes_comments.api";
import { VotingProjectComment } from "./types";

export const useVotingProjectCommentsById = (
  projectId: string,
): UseQueryResult<VotingProjectComment[], Error> => {
  return useQuery({
    queryKey: ["project_comments", projectId] as const,
    queryFn: async () => {
      const data = await projectVoteCommentsApi.getProjectCommentsById(projectId);
      return data ?? []; 
    },
    enabled: Boolean(projectId),
    staleTime: 30_000,
    refetchInterval: 30_000,
  });
};

export const useCreateVotingProjectComment = () => {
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

export const useUpdateVotingProjectComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectVoteCommentsApi.updateComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project_comments"] });
    },
  });
};

export const useDeleteVotingProjectComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) =>
      projectVoteCommentsApi.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project_comments"] });
    },
  });
};

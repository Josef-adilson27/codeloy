import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { taskCommentsApi } from "./task_chat";
export const useTaskCommentsById = (taskId: string) => {
  return useQuery({
    queryKey: ["task_comments", taskId],
    queryFn: () => taskCommentsApi.getTaskCommentsById(taskId),
    enabled: !!taskId,
    staleTime: 10 * 1000,
    refetchInterval: 15 * 1000, // Поллинг каждые 15 сек
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskCommentsApi.createComment,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["task_comments", variables.taskId],
      });
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskCommentsApi.updateComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task_comments"] });
    },
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => taskCommentsApi.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task_comments"] });
    },
  });
};
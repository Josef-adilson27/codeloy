import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { taskCommentsApi } from "./task_chat";
import { taskCommentKeys } from "../react-query-keys";


export const useTaskCommentsById = (taskId: string) => {
  return useQuery({
    queryKey: taskCommentKeys.thread(taskId),
    queryFn: () => taskCommentsApi.getTaskCommentsById(taskId),
    enabled: !!taskId,
    staleTime: 10 * 1000,
    refetchInterval: 20 * 1000, // Поллинг каждые 20 сек
  });
};

export const useCreateTaskComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskCommentsApi.createComment,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: taskCommentKeys.thread(variables.taskId),
      });
    },
  });
};

export const useUpdateTaskComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskCommentsApi.updateComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: taskCommentKeys.all() });
    },
  });
};

export const useDeleteTaskComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => taskCommentsApi.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: taskCommentKeys.all() });
    },
  });
};



// Читает счётчик одной задачи из общего кэша доски.
// Кнопок на экране много, а запрос один: одинаковые ключи объединяются
export const useTaskUnreadCount = (projectId: string) =>
  useQuery<Record<string, number>>({ 
    queryKey: taskCommentKeys.unread(projectId),
    queryFn: () => taskCommentsApi.getUnreadCounts(projectId),
    enabled: !!projectId,
    staleTime: 15_000,
    refetchInterval: 90_000,          
  });

export const useMarkCommentsAsRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    // В прежней версии параметр назывался commentId, а передавался taskId
    mutationFn: (taskId: string) => taskCommentsApi.commentsAsRead(taskId),
    onSuccess: (_data, taskId) => {
      // Бейдж гаснет сразу, не дожидаясь очередного опроса
      queryClient.setQueriesData<Record<string, number>>(
        { queryKey: taskCommentKeys.unreadAll() },
        (old) => (old ? { ...old, [taskId]: 0 } : old),
      );
      queryClient.invalidateQueries({
        queryKey: taskCommentKeys.thread(taskId),
      });
    },
  });
};

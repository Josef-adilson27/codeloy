/* eslint-disable @typescript-eslint/no-explicit-any */
// hooks/useTaskChat.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
  useInfiniteQuery,
} from '@tanstack/react-query';


import { toast } from 'sonner';
import { taskChat } from './task_chat';
import { CommentResponseDto, CreateCommentDto, UpdateCommentDto } from './types';

// ============================================
// КЛЮЧИ ДЛЯ КЕША
// ============================================
export const taskCommentKeys = {
  all: ['task-comments'] as const,
  list: (taskId: string) => [...taskCommentKeys.all, 'list', taskId] as const,
  count: (taskId: string) => [...taskCommentKeys.all, 'count', taskId] as const,
  detail: (commentId: string) => [...taskCommentKeys.all, 'detail', commentId] as const,
};

// ============================================
// 1. ПОЛУЧИТЬ КОММЕНТАРИИ К ЗАДАЧЕ
// ============================================
export const useTaskComments = (
  taskId: string,
  options?: UseQueryOptions<CommentResponseDto[]>,
) => {
  return useQuery<CommentResponseDto[]>({
    queryKey: taskCommentKeys.list(taskId),
    queryFn: () => taskChat.getComments(taskId),
    staleTime: 30 * 1000,
    enabled: !!taskId,
    ...options,
  });
};

// ============================================
// 2. ПОЛУЧИТЬ КОММЕНТАРИИ С БЕСКОНЕЧНОЙ ПРОКРУТКОЙ
// ============================================
export const useInfiniteTaskComments = (taskId: string) => {
  return useInfiniteQuery({
    queryKey: taskCommentKeys.list(taskId),
    queryFn: ({ pageParam }) =>
      taskChat.getComments(taskId),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      // Если комментариев меньше 20, значит больше нет
      if (lastPage.length < 20) return undefined;
      return allPages.length;
    },
    enabled: !!taskId,
  });
};

// ============================================
// 3. СОЗДАТЬ КОММЕНТАРИЙ
// ============================================
export const useCreateTaskComment = (taskId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCommentDto) =>
      taskChat.createComment(taskId, data),

    onSuccess: (newComment) => {
      // Обновляем список комментариев
      queryClient.setQueryData<CommentResponseDto[]>(
        taskCommentKeys.list(taskId),
        (old) => {
          if (!old) return [newComment];
          return [...old, newComment];
        },
      );

      // Обновляем счетчик комментариев
      queryClient.invalidateQueries({
        queryKey: taskCommentKeys.count(taskId),
      });
    },

    onError: (error: any) => {
      toast.error(error?.message || 'Не удалось создать комментарий');
    },
  });
};

// ============================================
// 4. ОБНОВИТЬ КОММЕНТАРИЙ
// ============================================
export const useUpdateTaskComment = (taskId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId, data }: { commentId: string; data: UpdateCommentDto }) =>
      taskChat.updateComment(commentId, data),

    onSuccess: (updatedComment, variables) => {
      // Обновляем комментарий в списке
      queryClient.setQueryData<CommentResponseDto[]>(
        taskCommentKeys.list(taskId),
        (old) => {
          if (!old) return [];
          return old.map((comment) =>
            comment.id === variables.commentId ? updatedComment : comment,
          );
        },
      );

      // Обновляем детальный комментарий
      queryClient.setQueryData(
        taskCommentKeys.detail(variables.commentId),
        updatedComment,
      );

      toast.success('Комментарий обновлен');
    },

    onError: (error: any) => {
      toast.error(error?.message || 'Не удалось обновить комментарий');
    },
  });
};

// ============================================
// 5. УДАЛИТЬ КОММЕНТАРИЙ
// ============================================
export const useDeleteTaskComment = (taskId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => taskChat.deleteComment(commentId),

    onSuccess: (_, commentId) => {
      // Удаляем комментарий из списка
      queryClient.setQueryData<CommentResponseDto[]>(
        taskCommentKeys.list(taskId),
        (old) => {
          if (!old) return [];
          return old.filter((comment) => comment.id !== commentId);
        },
      );

      // Удаляем детальный комментарий
      queryClient.removeQueries({
        queryKey: taskCommentKeys.detail(commentId),
      });

      // Обновляем счетчик
      queryClient.invalidateQueries({
        queryKey: taskCommentKeys.count(taskId),
      });

      toast.success('Комментарий удален');
    },

    onError: (error: any) => {
      toast.error(error?.message || 'Не удалось удалить комментарий');
    },
  });
};

// ============================================
// 6. ПОЛУЧИТЬ КОЛИЧЕСТВО КОММЕНТАРИЕВ
// ============================================
export const useTaskCommentCount = (taskId: string) => {
  return useQuery({
    queryKey: taskCommentKeys.count(taskId),
    queryFn: () => taskChat.getCommentCount(taskId),
    staleTime: 60 * 1000,
    enabled: !!taskId,
    select: (data) => data.count,
  });
};

// ============================================
// 7. ОТВЕТИТЬ НА КОММЕНТАРИЙ (вложенный)
// ============================================
export const useReplyToTaskComment = (taskId: string, parentCommentId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCommentDto) =>
      taskChat.createComment(taskId, { ...data, parentCommentId }),

    onSuccess: (newComment) => {
      // Обновляем список комментариев
      queryClient.setQueryData<CommentResponseDto[]>(
        taskCommentKeys.list(taskId),
        (old) => {
          if (!old) return [newComment];
          return [...old, newComment];
        },
      );

      // Обновляем родительский комментарий (добавляем ответ)
      queryClient.setQueryData<CommentResponseDto>(
        taskCommentKeys.detail(parentCommentId),
        (old) => {
          if (!old) return old;
          return {
            ...old,
            replies: old.replies ? [...old.replies, newComment] : [newComment],
            _count: {
              replies: (old._count?.replies || 0) + 1,
            },
          };
        },
      );
    },

    onError: (error: any) => {
      toast.error(error?.message || 'Не удалось создать ответ');
    },
  });
};

// ============================================
// 8. ОПТИМИСТИЧНОЕ СОЗДАНИЕ КОММЕНТАРИЯ
// ============================================
export const useOptimisticCreateComment = (taskId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCommentDto) =>
      taskChat.createComment(taskId, data),

    onMutate: async (newComment) => {
      // Отменяем текущие запросы
      await queryClient.cancelQueries({
        queryKey: taskCommentKeys.list(taskId),
      });

      // Сохраняем старые данные
      const previousComments = queryClient.getQueryData<CommentResponseDto[]>(
        taskCommentKeys.list(taskId),
      );

      // Оптимистичное обновление (временный комментарий)
      const optimisticComment: CommentResponseDto = {
        id: `temp-${Date.now()}`,
        content: newComment.content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        author: {
          id: 'current-user',
          name: 'Вы',
          avatar: null,
        },
        taskId: taskId,
        parentCommentId: newComment.parentCommentId,
        replies: [],
        _count: { replies: 0 },
      };

      queryClient.setQueryData<CommentResponseDto[]>(
        taskCommentKeys.list(taskId),
        (old) => {
          if (!old) return [optimisticComment];
          return [...old, optimisticComment];
        },
      );

      return { previousComments };
    },

    onSuccess: (realComment, variables, context) => {
      // Заменяем временный комментарий на реальный
      queryClient.setQueryData<CommentResponseDto[]>(
        taskCommentKeys.list(taskId),
        (old) => {
          if (!old) return [realComment];
          return old.map((comment) =>
            comment.id === `temp-${Date.now()}` ? realComment : comment,
          );
        },
      );

      // Обновляем счетчик
      queryClient.invalidateQueries({
        queryKey: taskCommentKeys.count(taskId),
      });
    },

    onError: (error, variables, context) => {
      // Откатываем изменения
      if (context?.previousComments) {
        queryClient.setQueryData(
          taskCommentKeys.list(taskId),
          context.previousComments,
        );
      }
      toast.error(error?.message || 'Не удалось создать комментарий');
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: taskCommentKeys.list(taskId),
      });
    },
  });
};
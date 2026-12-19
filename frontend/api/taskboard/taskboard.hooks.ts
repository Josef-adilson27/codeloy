/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { taskboardApi } from "./taskboard";
import {
  CreateRetroItemPayload,
  CreateTask,
  RetrospectiveResponse,
  Task,
  UpdateRetroItemPayload,
  UpdateTask,
  UpdateTaskStatus,
} from "./types";
import { taskboardKeys } from "../react-query-keys";

export const useTasks = (projectId: string) => {
  return useQuery({
    queryKey: taskboardKeys.tasks(projectId),
    queryFn: () => taskboardApi.getTasks(projectId),
    enabled: !!projectId,
    staleTime: 30 * 1000,
  });
};

export const useTasksByStatus = (projectId: string, status: string) => {
  return useQuery({
    queryKey: taskboardKeys.tasksByStatus(projectId, status),
    queryFn: () => taskboardApi.getTasksByStatus(projectId, status),
    enabled: !!projectId && !!status,
    staleTime: 30 * 1000,
  });
};

export const useTask = (taskId: string) => {
  return useQuery({
    queryKey: taskboardKeys.task(taskId),
    queryFn: () => taskboardApi.getTask(taskId),
    enabled: !!taskId,
    staleTime: 30 * 1000,
  });
};

export const useCreateTask = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTask) => taskboardApi.createTask(projectId, data),
    onSuccess: (newTask) => {
      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) => {
          if (!old) return [newTask];
          if (old.some((t) => t.id === newTask.id)) return old;
          return [...old, newTask];
        },
      );

      queryClient.invalidateQueries({
        queryKey: taskboardKeys.stats(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: taskboardKeys.history(projectId),
      });

      toast.success("Задача создана");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось создать задачу");
    },
  });
};

export const useUpdateTask = (taskId: string, projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateTask) => taskboardApi.updateTask(taskId, data),
    onSuccess: (updatedTask) => {
      queryClient.setQueryData(taskboardKeys.task(taskId), updatedTask);

      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) => old?.map((t) => (t.id === taskId ? updatedTask : t)) || [],
      );

      queryClient.invalidateQueries({
        queryKey: taskboardKeys.stats(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: taskboardKeys.history(projectId),
      });

      toast.success("Задача обновлена");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось обновить задачу");
    },
  });
};

export const useUpdateTaskStatus = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      data,
    }: {
      taskId: string;
      data: UpdateTaskStatus;
    }) => taskboardApi.updateTaskStatus(taskId, data),

    onMutate: async ({ taskId, data }) => {
      await queryClient.cancelQueries({
        queryKey: taskboardKeys.tasks(projectId),
      });

      const previousTasks = queryClient.getQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
      );

      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) =>
          old?.map((t) =>
            t.id === taskId ? { ...t, status: data.status } : t,
          ) || [],
      );

      return { previousTasks };
    },

    onSuccess: (updatedTask) => {
      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) =>
          old?.map((t) => (t.id === updatedTask.id ? updatedTask : t)) || [],
      );

      queryClient.invalidateQueries({
        queryKey: taskboardKeys.stats(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: taskboardKeys.history(projectId),
      });

      toast.success("Статус обновлён");
    },

    onError: (error: any, _variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(
          taskboardKeys.tasks(projectId),
          context.previousTasks,
        );
      }
      toast.error(error?.message || "Не удалось обновить статус");
    },
  });
};

export const useAssignTask = (taskId: string, projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (assigneeUserId: string) =>
      taskboardApi.assignTask(taskId, assigneeUserId),

    onSuccess: (updatedTask) => {
      queryClient.setQueryData(taskboardKeys.task(taskId), updatedTask);

      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) => old?.map((t) => (t.id === taskId ? updatedTask : t)) ?? [],
      );

      queryClient.invalidateQueries({
        queryKey: taskboardKeys.stats(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: taskboardKeys.history(projectId),
      });

      toast.success("Исполнитель назначен");
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось назначить исполнителя");
    },
  });
};

export const useUnassignTask = (taskId: string, projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (assigneeUserId?: string) =>
      taskboardApi.unassignTask(taskId, assigneeUserId),

    onSuccess: (updatedTask, assigneeUserId) => {
      queryClient.setQueryData(taskboardKeys.task(taskId), updatedTask);

      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) => old?.map((t) => (t.id === taskId ? updatedTask : t)) ?? [],
      );

      queryClient.invalidateQueries({
        queryKey: taskboardKeys.stats(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: taskboardKeys.history(projectId),
      });

      toast.success(
        assigneeUserId
          ? "Исполнитель снят с задачи"
          : "Все исполнители сняты с задачи",
      );
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось снять исполнителя");
    },
  });
};

export const useDeleteTask = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => taskboardApi.deleteTask(taskId),
    onSuccess: (_, taskId) => {
      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) => old?.filter((t) => t.id !== taskId) || [],
      );

      queryClient.invalidateQueries({
        queryKey: taskboardKeys.stats(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: taskboardKeys.history(projectId),
      });

      toast.success("Задача удалена");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить задачу");
    },
  });
};

export const useTaskStats = (projectId: string) => {
  return useQuery({
    queryKey: taskboardKeys.stats(projectId),
    queryFn: () => taskboardApi.getStats(projectId),
    enabled: !!projectId,
    staleTime: 60 * 1000,
  });
};

export const useTasksHistory = (
  projectId: string,
  page: number,
  limit: number,
  fieldName?: string,
  search?: string,
) => {
  return useQuery({
    queryKey: taskboardKeys.history(projectId, page, limit, fieldName, search),
    queryFn: () =>
      taskboardApi.getTasksHistory(projectId, page, limit, fieldName, search),
    enabled: !!projectId,
    staleTime: 30 * 1000,
    placeholderData: (prev) => prev,
  });
};

// ============================================
// РЕТРОСПЕКТИВА
// ============================================
export const useTaskRetrospective = (projectId: string, weekStart: string) => {
  return useQuery({
    queryKey: taskboardKeys.retrospective(projectId, weekStart),
    queryFn: () => taskboardApi.getRetrospective(projectId, weekStart),
    enabled: !!projectId && !!weekStart,
    staleTime: 30 * 1000,
  });
};

export const useCreateRetroItem = (projectId: string, weekStart: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRetroItemPayload) =>
      taskboardApi.createRetroItem(projectId, payload),
    onSuccess: (created) => {
      queryClient.setQueryData<RetrospectiveResponse>(
        taskboardKeys.retrospective(projectId, weekStart),
        (old) => {
          if (!old) {
            return {
              weekStart,
              items: [created],
              availableWeeks: [{ weekStart, count: 1 }],
            };
          }
          const exists = old.availableWeeks.some(
            (w) => w.weekStart === weekStart,
          );
          const availableWeeks = exists
            ? old.availableWeeks.map((w) =>
                w.weekStart === weekStart ? { ...w, count: w.count + 1 } : w,
              )
            : [{ weekStart, count: 1 }, ...old.availableWeeks].sort((a, b) =>
                b.weekStart.localeCompare(a.weekStart),
              );

          return {
            ...old,
            items: [...old.items, created],
            availableWeeks,
          };
        },
      );
      toast.success("Запись добавлена");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось добавить запись");
    },
  });
};

export const useUpdateRetroItem = (projectId: string, weekStart: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      itemId,
      payload,
    }: {
      itemId: string;
      payload: UpdateRetroItemPayload;
    }) => taskboardApi.updateRetroItem(itemId, payload),
    onSuccess: (updated) => {
      queryClient.setQueryData<RetrospectiveResponse>(
        taskboardKeys.retrospective(projectId, weekStart),
        (old) =>
          old
            ? {
                ...old,
                items: old.items.map((item) =>
                  item.id === updated.id ? updated : item,
                ),
              }
            : old,
      );
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось обновить запись");
    },
  });
};

export const useDeleteRetroItem = (projectId: string, weekStart: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId: string) => taskboardApi.deleteRetroItem(itemId),
    onSuccess: (_, itemId) => {
      queryClient.setQueryData<RetrospectiveResponse>(
        taskboardKeys.retrospective(projectId, weekStart),
        (old) => {
          if (!old) return old;
          const nextItems = old.items.filter((item) => item.id !== itemId);
          const availableWeeks = old.availableWeeks
            .map((w) =>
              w.weekStart === weekStart
                ? { ...w, count: Math.max(0, w.count - 1) }
                : w,
            )
            .filter((w) => w.count > 0);
          return {
            ...old,
            items: nextItems,
            availableWeeks,
          };
        },
      );
      toast.success("Запись удалена");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить запись");
    },
  });
};

// ============================================
// SSE-СТРИМ
// ============================================
export const useTaskboardStream = (projectId: string) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!projectId) return;

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";
    const eventSource = new EventSource(
      `${backendUrl}/api/taskboard/stream/${projectId}`,
      { withCredentials: true },
    );

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "INITIAL":
            queryClient.setQueryData(
              taskboardKeys.tasks(projectId),
              data.tasks,
            );
            break;

          case "TASK_CREATED":
            queryClient.setQueryData<Task[]>(
              taskboardKeys.tasks(projectId),
              (old) => {
                if (!old) return [data.task];
                if (old.some((t) => t.id === data.task.id)) return old;
                return [...old, data.task];
              },
            );
            queryClient.invalidateQueries({
              queryKey: taskboardKeys.stats(projectId),
            });
            queryClient.invalidateQueries({
              queryKey: taskboardKeys.history(projectId),
            });
            break;

          case "TASK_UPDATED":
            queryClient.setQueryData<Task[]>(
              taskboardKeys.tasks(projectId),
              (old) =>
                old?.map((t) => (t.id === data.task.id ? data.task : t)) || [],
            );
            queryClient.invalidateQueries({
              queryKey: taskboardKeys.stats(projectId),
            });
            queryClient.invalidateQueries({
              queryKey: taskboardKeys.history(projectId),
            });
            break;

          case "TASK_STATUS_CHANGED":
            queryClient.setQueryData<Task[]>(
              taskboardKeys.tasks(projectId),
              (old) =>
                old?.map((t) => (t.id === data.task.id ? data.task : t)) || [],
            );
            queryClient.invalidateQueries({
              queryKey: taskboardKeys.stats(projectId),
            });
            queryClient.invalidateQueries({
              queryKey: taskboardKeys.history(projectId),
            });
            break;

          case "TASK_DELETED":
            queryClient.setQueryData<Task[]>(
              taskboardKeys.tasks(projectId),
              (old) => old?.filter((t) => t.id !== data.taskId) || [],
            );
            queryClient.invalidateQueries({
              queryKey: taskboardKeys.stats(projectId),
            });
            queryClient.invalidateQueries({
              queryKey: taskboardKeys.history(projectId),
            });
            break;

          default:
            break;
        }
      } catch (error) {
        console.error("Failed to parse SSE message:", error);
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [projectId, queryClient]);
};
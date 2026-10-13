import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { taskboardApi } from "./taskboard";
import { CreateTask, Task, UpdateTask, UpdateTaskStatus } from "./types";
import { useEffect } from "react";

// ============================================
// ФАБРИКА КЛЮЧЕЙ
// ============================================
export const taskboardKeys = {
  all: ["taskboard"] as const,

  tasks: (projectId: string) =>
    [...taskboardKeys.all, "tasks", projectId] as const,
  tasksByStatus: (projectId: string, status: string) =>
    [...taskboardKeys.tasks(projectId), status] as const,

  task: (taskId: string) => [...taskboardKeys.all, "task", taskId] as const,

  stats: (projectId: string) =>
    [...taskboardKeys.all, "stats", projectId] as const,

  history: (projectId: string, page?: number, limit?: number) =>
    page !== undefined && limit !== undefined
      ? ([...taskboardKeys.all, "history", projectId, page, limit] as const)
      : ([...taskboardKeys.all, "history", projectId] as const),
};

// ============================================
// 1. СПИСОК ЗАДАЧ ПРОЕКТА
// ============================================
export const useTasks = (projectId: string) => {
  return useQuery({
    queryKey: taskboardKeys.tasks(projectId),
    queryFn: () => taskboardApi.getTasks(projectId),
    enabled: !!projectId,
    staleTime: 30 * 1000,
  });
};

// ============================================
// 2. СПИСОК ЗАДАЧ ПО СТАТУСУ
// ============================================
export const useTasksByStatus = (projectId: string, status: string) => {
  return useQuery({
    queryKey: taskboardKeys.tasksByStatus(projectId, status),
    queryFn: () => taskboardApi.getTasksByStatus(projectId, status),
    enabled: !!projectId && !!status,
    staleTime: 30 * 1000,
  });
};

// ============================================
// 3. КОНКРЕТНАЯ ЗАДАЧА
// ============================================
export const useTask = (taskId: string) => {
  return useQuery({
    queryKey: taskboardKeys.task(taskId),
    queryFn: () => taskboardApi.getTask(taskId),
    enabled: !!taskId,
    staleTime: 30 * 1000,
  });
};

// ============================================
// 4. СОЗДАНИЕ ЗАДАЧИ
// ============================================
export const useCreateTask = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTask) => taskboardApi.createTask(projectId, data),
    onSuccess: (newTask) => {
      // Оптимистично добавляем в кеш
      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) => {
          if (!old) return [newTask];
          if (old.some((t) => t.id === newTask.id)) return old; // ← уже есть
          return [...old, newTask];
        },
      );

      // Обновляем статистику
      queryClient.invalidateQueries({
        queryKey: taskboardKeys.stats(projectId),
      });

      toast.success("✅ Задача создана!");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось создать задачу");
    },
  });
};

// ============================================
// 5. ОБНОВЛЕНИЕ ЗАДАЧИ
// ============================================
export const useUpdateTask = (taskId: string, projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateTask) => taskboardApi.updateTask(taskId, data),
    onSuccess: (updatedTask) => {
      queryClient.setQueryData(taskboardKeys.task(taskId), updatedTask);

      // Обновляем список
      queryClient.setQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
        (old) => old?.map((t) => (t.id === taskId ? updatedTask : t)) || [],
      );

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

// ============================================
// 6. ОБНОВЛЕНИЕ СТАТУСА ЗАДАЧИ
// ============================================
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

    // Оптимистичное обновление
    onMutate: async ({ taskId, data }) => {
      await queryClient.cancelQueries({
        queryKey: taskboardKeys.tasks(projectId),
      });

      const previousTasks = queryClient.getQueryData<Task[]>(
        taskboardKeys.tasks(projectId),
      );

      // Мгновенно меняем статус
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

      // Смена статуса — ещё одна запись в TaskHistory
      queryClient.invalidateQueries({
        queryKey: taskboardKeys.history(projectId),
      });

      toast.success("Статус обновлён");
    },

    onError: (error: any, variables, context) => {
      // Откат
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

// ============================================
// НАЗНАЧЕНИЕ ИСПОЛНИТЕЛЯ
// ============================================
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

// ============================================
// СНЯТИЕ ИСПОЛНИТЕЛЯ
// ============================================
export const useUnassignTask = (taskId: string, projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => taskboardApi.unassignTask(taskId),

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

      toast.success("Исполнитель снят с задачи");
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось снять исполнителя");
    },
  });
};

// ============================================
// 7. УДАЛЕНИЕ ЗАДАЧИ
// ============================================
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

      toast.success("Задача удалена");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить задачу");
    },
  });
};

// ============================================
// 8. СТАТИСТИКА
// ============================================
export const useTaskStats = (projectId: string) => {
  return useQuery({
    queryKey: taskboardKeys.stats(projectId),
    queryFn: () => taskboardApi.getStats(projectId),
    enabled: !!projectId,
    staleTime: 60 * 1000,
  });
};

// ============================================
// 9. ИСТОРИЯ ИЗМЕНЕНИЙ ЗАДАЧ ПРОЕКТА
// ============================================
export const useTasksHistory = (
  projectId: string,
  page: number,
  limit: number,
) => {
  return useQuery({
    queryKey: taskboardKeys.history(projectId, page, limit),
    queryFn: () => taskboardApi.getTasksHistory(projectId, page, limit),
    enabled: !!projectId,
    staleTime: 30 * 1000,
    placeholderData: (prev) => prev,
  });
};

// ============================================
// 9. SSE-СТРИМ
// ============================================
export const useTaskboardStream = (projectId: string) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!projectId) return;

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    const eventSource = new EventSource(
      `${backendUrl}/api/taskboard/stream/${projectId}`,
      { withCredentials: true },
    );

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          // --------------------------------------------
          // НАЧАЛЬНАЯ ЗАГРУЗКА
          // --------------------------------------------
          case "INITIAL":
            queryClient.setQueryData(
              ["taskboard", "tasks", projectId],
              data.tasks,
            );
            break;

          // --------------------------------------------
          // СОЗДАНА ЗАДАЧА
          // --------------------------------------------
          case "TASK_CREATED":
            queryClient.setQueryData<Task[]>(
              ["taskboard", "tasks", projectId],
              (old) => (old ? [...old, data.task] : [data.task]),
            );
            break;

          // --------------------------------------------
          // ОБНОВЛЕНА ЗАДАЧА (полностью)
          // --------------------------------------------
          case "TASK_UPDATED":
            queryClient.setQueryData<Task[]>(
              ["taskboard", "tasks", projectId],
              (old) =>
                old?.map((t) => (t.id === data.task.id ? data.task : t)) || [],
            );
            break;

          // --------------------------------------------
          // ИЗМЕНЁН СТАТУС
          // --------------------------------------------
          case "TASK_STATUS_CHANGED":
            queryClient.setQueryData<Task[]>(
              ["taskboard", "tasks", projectId],
              (old) =>
                old?.map((t) => (t.id === data.task.id ? data.task : t)) || [],
            );
            queryClient.invalidateQueries({
              queryKey: ["taskboard", "stats", projectId],
            });
            break;

          // --------------------------------------------
          // УДАЛЕНА ЗАДАЧА
          // --------------------------------------------
          case "TASK_DELETED":
            queryClient.setQueryData<Task[]>(
              ["taskboard", "tasks", projectId],
              (old) => old?.filter((t) => t.id !== data.taskId) || [],
            );
            queryClient.invalidateQueries({
              queryKey: ["taskboard", "stats", projectId],
            });
            break;
          // --------------------------------------------
          // НЕИЗВЕСТНОЕ СОБЫТИЕ
          // --------------------------------------------
          default:
            console.warn("⚠️ Unknown SSE event:", data.type);
        }
      } catch (error) {
        console.error("❌ Failed to parse SSE message:", error);
      }
    };

    eventSource.onerror = (error) => {
      console.error("❌ SSE error:", error);
      eventSource.close();
    };

    return () => {
      console.log("🔌 SSE connection closed");
      eventSource.close();
    };
  }, [projectId, queryClient]);
};

import { baseApi } from "../base_api/base_api";
import {
  CreateTask,
  Task,
  TaskHistoryResponse,
  UpdateTask,
  UpdateTaskStatus,
} from "./types";

class TaskboardApi {
  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАДАЧИ ПРОЕКТА
  // ============================================
  async getTasks(projectId: string): Promise<Task[]> {
    return baseApi.request<Task[]>(`/api/taskboard/${projectId}`, {
      method: "GET",
    });
  }

  // ============================================
  // 2. ПОЛУЧИТЬ ЗАДАЧИ ПО СТАТУСУ
  // ============================================
  async getTasksByStatus(projectId: string, status: string): Promise<Task[]> {
    return baseApi.request<Task[]>(
      `/api/taskboard/${projectId}/status/${status}`,
      {
        method: "GET",
      },
    );
  }

  // ============================================
  // 3. ПОЛУЧИТЬ ОДНУ ЗАДАЧУ
  // ============================================
  async getTask(taskId: string): Promise<Task> {
    return baseApi.request<Task>(`/api/taskboard/tasks/${taskId}`, {
      method: "GET",
    });
  }

  // ============================================
  // 4. СОЗДАТЬ ЗАДАЧУ
  // ============================================
  async createTask(projectId: string, data: CreateTask): Promise<Task> {
    return baseApi.request<Task>(`/api/taskboard/${projectId}/tasks`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // ============================================
  // 5. ОБНОВИТЬ ЗАДАЧУ
  // ============================================
  async updateTask(taskId: string, data: UpdateTask): Promise<Task> {
    return baseApi.request<Task>(`/api/taskboard/tasks/${taskId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  assignTask = async (
    taskId: string,
    assigneeUserId: string,
  ): Promise<Task> => {
    return baseApi.request<Task>(`/api/taskboard/tasks/${taskId}/assign`, {
      method: "PATCH",
      body: JSON.stringify({ assigneeUserId }),
    });
  };

  unassignTask = async (taskId: string): Promise<Task> => {
    return baseApi.request<Task>(`/api/taskboard/tasks/${taskId}/assign`, {
      method: "DELETE",
    });
  };
  // ============================================
  // 6. ИЗМЕНИТЬ СТАТУС ЗАДАЧИ
  // ============================================
  async updateTaskStatus(
    taskId: string,
    data: UpdateTaskStatus,
  ): Promise<Task> {
    return baseApi.request<Task>(`/api/taskboard/tasks/${taskId}/status`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  // ============================================
  // 7. УДАЛИТЬ ЗАДАЧУ
  // ============================================
  async deleteTask(taskId: string): Promise<{ success: boolean }> {
    return baseApi.request<{ success: boolean }>(
      `/api/taskboard/tasks/${taskId}`,
      {
        method: "DELETE",
      },
    );
  }

  // ============================================
  // 8. ПОЛУЧИТЬ СТАТИСТИКУ
  // ============================================
  async getStats(projectId: string): Promise<{
    total: number;
    backlog: number;
    todo: number;
    inProgress: number;
    review: number;
    completed: number;
    overdue: number;
  }> {
    return baseApi.request(`/api/taskboard/${projectId}/stats`, {
      method: "GET",
    });
  }

  async getTasksHistory(
    projectId: string,
    page = 1,
    limit = 50,
  ): Promise<TaskHistoryResponse> {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    return baseApi.request<TaskHistoryResponse>(
      `/api/taskboard/${projectId}/history?${params}`,
      { method: "GET" },
    );
  }
}

export const taskboardApi = new TaskboardApi();
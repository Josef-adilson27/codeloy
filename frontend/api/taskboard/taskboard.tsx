import { baseApi } from "../base_api/base_api";
import {
  CreateRetroItemPayload,
  CreateTask,
  RetroItem,
  RetrospectiveResponse,
  Task,
  TaskHistoryResponse,
  TaskStats,
  UpdateRetroItemPayload,
  UpdateTask,
  UpdateTaskStatus,
} from "./types";

class TaskboardApi {
  async getTasks(projectId: string): Promise<Task[]> {
    return baseApi.request<Task[]>(`/api/taskboard/${projectId}`, {
      method: "GET",
    });
  }

  async getTasksByStatus(projectId: string, status: string): Promise<Task[]> {
    return baseApi.request<Task[]>(
      `/api/taskboard/${projectId}/status/${status}`,
      { method: "GET" },
    );
  }

  async getTask(taskId: string): Promise<Task> {
    return baseApi.request<Task>(`/api/taskboard/tasks/${taskId}`, {
      method: "GET",
    });
  }

  async createTask(projectId: string, data: CreateTask): Promise<Task> {
    return baseApi.request<Task>(`/api/taskboard/${projectId}/tasks`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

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

  unassignTask = async (
    taskId: string,
    assigneeUserId?: string,
  ): Promise<Task> => {
    const query = assigneeUserId
      ? `?assigneeUserId=${encodeURIComponent(assigneeUserId)}`
      : "";
    return baseApi.request<Task>(
      `/api/taskboard/tasks/${taskId}/assign${query}`,
      {
        method: "DELETE",
      },
    );
  };

  async updateTaskStatus(
    taskId: string,
    data: UpdateTaskStatus,
  ): Promise<Task> {
    return baseApi.request<Task>(`/api/taskboard/tasks/${taskId}/status`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteTask(taskId: string): Promise<{ success: boolean }> {
    return baseApi.request<{ success: boolean }>(
      `/api/taskboard/tasks/${taskId}`,
      { method: "DELETE" },
    );
  }

  async getStats(projectId: string): Promise<TaskStats> {
    return baseApi.request<TaskStats>(`/api/taskboard/${projectId}/stats`, {
      method: "GET",
    });
  }

  async getTasksHistory(
    projectId: string,
    page = 1,
    limit = 50,
    fieldName?: string,
    search?: string,
  ): Promise<TaskHistoryResponse> {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    if (fieldName && fieldName !== "ALL") params.set("fieldName", fieldName);
    if (search?.trim()) params.set("search", search.trim());

    return baseApi.request<TaskHistoryResponse>(
      `/api/taskboard/${projectId}/history?${params}`,
      { method: "GET" },
    );
  }

  async getRetrospective(
    projectId: string,
    weekStart?: string,
  ): Promise<RetrospectiveResponse> {
    const params = new URLSearchParams();
    if (weekStart) params.set("weekStart", weekStart);
    const qs = params.toString();

    return baseApi.request<RetrospectiveResponse>(
      `/api/taskboard/${projectId}/retrospective${qs ? `?${qs}` : ""}`,
      { method: "GET" },
    );
  }

  async createRetroItem(
    projectId: string,
    payload: CreateRetroItemPayload,
  ): Promise<RetroItem> {
    return baseApi.request<RetroItem>(
      `/api/taskboard/${projectId}/retrospective`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  }

  async updateRetroItem(
    itemId: string,
    payload: UpdateRetroItemPayload,
  ): Promise<RetroItem> {
    return baseApi.request<RetroItem>(
      `/api/taskboard/retrospective/${itemId}`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
    );
  }

  async deleteRetroItem(itemId: string): Promise<{ success: boolean }> {
    return baseApi.request<{ success: boolean }>(
      `/api/taskboard/retrospective/${itemId}`,
      { method: "DELETE" },
    );
  }
}

export const taskboardApi = new TaskboardApi();
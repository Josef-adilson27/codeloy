import { baseApi } from "../base_api/base_api";
import { CommentResponseDto, CreateCommentDto, UpdateCommentDto } from "./types";

class TaskChat {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }
   // ============================================
  // 1. ПОЛУЧИТЬ КОММЕНТАРИИ К ЗАДАЧЕ
  // ============================================
  async getComments(taskId: string): Promise<CommentResponseDto[]> {
    return this.baseApi.request<CommentResponseDto[]>(
      `/api/task_chat/${taskId}/comments`,
      {
        method: 'GET',
      },
    );
  }

  // ============================================
  // 2. СОЗДАТЬ КОММЕНТАРИЙ
  // ============================================
  async createComment(
    taskId: string,
    data: CreateCommentDto,
  ): Promise<CommentResponseDto> {
    return this.baseApi.request<CommentResponseDto>(
      `/api/task_chat/${taskId}/comments`,
      {
        method: 'POST',
        body: JSON.stringify(data),
      },
    );
  }

  // ============================================
  // 3. ОБНОВИТЬ КОММЕНТАРИЙ
  // ============================================
  async updateComment(
    commentId: string,
    data: UpdateCommentDto,
  ): Promise<CommentResponseDto> {
    return this.baseApi.request<CommentResponseDto>(
      `/api/task_chat/comments/${commentId}`,
      {
        method: 'PATCH',
        body: JSON.stringify(data),
      },
    );
  }

  // ============================================
  // 4. УДАЛИТЬ КОММЕНТАРИЙ
  // ============================================
  async deleteComment(commentId: string): Promise<{ success: boolean }> {
    return this.baseApi.request<{ success: boolean }>(
      `/api/task_chat/comments/${commentId}`,
      {
        method: 'DELETE',
      },
    );
  }

  // ============================================
  // 5. ПОЛУЧИТЬ КОЛИЧЕСТВО КОММЕНТАРИЕВ
  // ============================================
  async getCommentCount(taskId: string): Promise<{ count: number }> {
    return this.baseApi.request<{ count: number }>(
      `/api/task_chat/${taskId}/comments/count`,
      {
        method: 'GET',
      },
    );
  }
}

export const taskChat = new TaskChat();

/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "../base_api/base_api";
import {
  MessageResponseDto,
  SendMessageDto,
  ProjectWithChatDto,
  MessageHistoryDto,
} from "./types";

class ProjectChat {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  async getMessages(
    projectId: string,
    limit = 50,
    cursor?: string,
  ): Promise<MessageHistoryDto> {
    const params = new URLSearchParams();
    params.append("limit", String(limit));
    if (cursor) params.append("cursor", cursor);
    return this.baseApi.request<MessageHistoryDto>(
      `/api/project_chat/${projectId}/messages?${params.toString()}`,
      { method: "GET" },
    );
  }

  async sendMessage(data: SendMessageDto): Promise<MessageResponseDto> {
    return this.baseApi.request<MessageResponseDto>("/api/project_chat/send", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async deleteMessage(messageId: string): Promise<{ success: boolean }> {
    return this.baseApi.request<{ success: boolean }>(
      `/api/project_chat/messages/${messageId}`,
      { method: "DELETE" },
    );
  }

  async getProjectsWithChats(): Promise<ProjectWithChatDto[]> {
    return this.baseApi.request<ProjectWithChatDto[]>(
      "/api/project_chat/projects",
      { method: "GET" },
    );
  }
}

export const projectChat = new ProjectChat();

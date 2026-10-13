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

  async chatHistory(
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
    const formData = new FormData();

    formData.append("projectId", data.projectId);

    if (data.text) {
      formData.append("text", data.text);
    }

    if (data.image) {
      formData.append("chatImage", data.image);
    }

    if (data.file) {
      formData.append("chatFile", data.file);
    }

    if (data.replyToId) {
      formData.append("replyToId", data.replyToId);
    }

    return this.baseApi.request<MessageResponseDto>("/api/project_chat/send", {
      method: "POST",
      body: formData,
    });
  }

  async deleteMessage(messageId: string): Promise<{ success: boolean }> {
    return this.baseApi.request<{ success: boolean }>(
      `/api/project_chat/messages/${messageId}`,
      { method: "DELETE" },
    );
  }

  async updateMessage(
    messageId: string,
    text: string,
  ): Promise<MessageResponseDto> {
    return this.baseApi.request<MessageResponseDto>(
      `/api/project_chat/messages/${messageId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ text }),
      },
    );
  }

  async getProjectsWithChats(): Promise<ProjectWithChatDto[]> {
    return this.baseApi.request<ProjectWithChatDto[]>(
      "/api/project_chat/projects",
      { method: "GET" },
    );
  }

  toggleReaction = async (data: { messageId: string; emoji: string }) => {
    return this.baseApi.request<ProjectWithChatDto[]>(
      `/api/project_chat/${data.messageId}/reactions`,
      {
        method: "POST",
        body: JSON.stringify(data),
      },
    );
  };
}

export const projectChat = new ProjectChat();
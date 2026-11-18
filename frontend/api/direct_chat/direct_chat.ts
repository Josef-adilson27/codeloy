/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "../base_api/base_api";
import { DirectConversationDto, DirectMessageHistoryDto, DirectMessageResponseDto, DirectUnreadCountDto, SendDirectMessageDto } from "./types";


class DirectChat {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  async getConversations(): Promise<DirectConversationDto[]> {
    return this.baseApi.request<DirectConversationDto[]>(
      "/api/direct_chat/conversations",
      { method: "GET" },
    );
  }

  async chatHistory(
    peerId: string,
    limit = 50,
    cursor?: string,
  ): Promise<DirectMessageHistoryDto> {
    const params = new URLSearchParams();
    params.append("limit", String(limit));
    if (cursor) params.append("cursor", cursor);
    return this.baseApi.request<DirectMessageHistoryDto>(
      `/api/direct_chat/${peerId}/messages?${params.toString()}`,
      { method: "GET" },
    );
  }

  async sendMessage(
    data: SendDirectMessageDto,
  ): Promise<DirectMessageResponseDto> {
    const formData = new FormData();

    formData.append("receiverId", data.receiverId);

    if (data.projectId) {
      formData.append("projectId", data.projectId);
    }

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

    return this.baseApi.request<DirectMessageResponseDto>(
      "/api/direct_chat/send",
      {
        method: "POST",
        body: formData,
      },
    );
  }

  async updateMessage(
    messageId: string,
    text: string,
  ): Promise<DirectMessageResponseDto> {
    return this.baseApi.request<DirectMessageResponseDto>(
      `/api/direct_chat/messages/${messageId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ text }),
      },
    );
  }

  async deleteMessage(
    messageId: string,
  ): Promise<{ success: boolean; messageId: string }> {
    return this.baseApi.request<{ success: boolean; messageId: string }>(
      `/api/direct_chat/messages/${messageId}`,
      { method: "DELETE" },
    );
  }

  async markAsRead(
    peerId: string,
  ): Promise<{ success: boolean; count: number }> {
    return this.baseApi.request<{ success: boolean; count: number }>(
      `/api/direct_chat/${peerId}/read`,
      { method: "PATCH" },
    );
  }

  async getUnreadCount(): Promise<DirectUnreadCountDto> {
    return this.baseApi.request<DirectUnreadCountDto>(
      "/api/direct_chat/unread_count",
      { method: "GET" },
    );
  }
}

export const directChat = new DirectChat();

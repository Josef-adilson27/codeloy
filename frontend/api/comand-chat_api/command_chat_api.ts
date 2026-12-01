import { baseApi } from "../base_api/base_api";
import {
  CommandChatGroupDto,
  CommandChatInvitationDto,
  CommandChatSearchUser,
  CommandMessageHistoryDto,
  CommandMessageResponseDto,
  CreateCommandGroupPayload,
  InviteCommandMembersPayload,
  SendCommandMessagePayload,
} from "./types";

class CommandChatApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  async searchUsersForInvite(
    query: string,
    groupId?: string,
  ): Promise<CommandChatSearchUser[]> {
    const params = new URLSearchParams();
    if (query.trim()) params.append("q", query.trim());
    if (groupId) params.append("groupId", groupId);
    const qs = params.toString();
    return this.baseApi.request<CommandChatSearchUser[]>(
      `/api/command_chat/users/search${qs ? `?${qs}` : ""}`,
      { method: "GET" },
    );
  }

  async getMyGroups(): Promise<CommandChatGroupDto[]> {
    return this.baseApi.request<CommandChatGroupDto[]>(
      "/api/command_chat/groups",
      { method: "GET" },
    );
  }

  async createGroup(
    payload: CreateCommandGroupPayload,
  ): Promise<CommandChatGroupDto> {
    return this.baseApi.request<CommandChatGroupDto>(
      "/api/command_chat/groups",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  }

  async inviteMembers(
    groupId: string,
    payload: InviteCommandMembersPayload,
  ): Promise<{ invitedCount: number; skippedCount: number }> {
    return this.baseApi.request<{ invitedCount: number; skippedCount: number }>(
      `/api/command_chat/groups/${groupId}/invite`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  }

  async leaveGroup(groupId: string): Promise<{ success: boolean }> {
    return this.baseApi.request<{ success: boolean }>(
      `/api/command_chat/groups/${groupId}/leave`,
      { method: "POST" },
    );
  }

  async removeMember(
    groupId: string,
    memberUserId: string,
  ): Promise<{ success: boolean }> {
    return this.baseApi.request<{ success: boolean }>(
      `/api/command_chat/groups/${groupId}/members/${memberUserId}`,
      { method: "DELETE" },
    );
  }

  async deleteGroup(
    groupId: string,
  ): Promise<{ success: boolean; groupId: string }> {
    return this.baseApi.request<{ success: boolean; groupId: string }>(
      `/api/command_chat/groups/${groupId}`,
      { method: "DELETE" },
    );
  }

  async getPendingInvitations(): Promise<CommandChatInvitationDto[]> {
    return this.baseApi.request<CommandChatInvitationDto[]>(
      "/api/command_chat/invitations",
      { method: "GET" },
    );
  }

  async acceptInvitation(
    invitationId: string,
  ): Promise<{ success: boolean; groupId: string }> {
    return this.baseApi.request<{ success: boolean; groupId: string }>(
      `/api/command_chat/invitations/${invitationId}/accept`,
      { method: "POST" },
    );
  }

  async rejectInvitation(
    invitationId: string,
  ): Promise<{ success: boolean; groupId: string }> {
    return this.baseApi.request<{ success: boolean; groupId: string }>(
      `/api/command_chat/invitations/${invitationId}/reject`,
      { method: "POST" },
    );
  }

  async chatHistory(
    groupId: string,
    limit = 50,
    cursor?: string,
  ): Promise<CommandMessageHistoryDto> {
    const params = new URLSearchParams();
    params.append("limit", String(limit));
    if (cursor) params.append("cursor", cursor);
    return this.baseApi.request<CommandMessageHistoryDto>(
      `/api/command_chat/${groupId}/messages?${params.toString()}`,
      { method: "GET" },
    );
  }

  async sendMessage(
    data: SendCommandMessagePayload,
  ): Promise<CommandMessageResponseDto> {
    const formData = new FormData();
    formData.append("groupId", data.groupId);
    if (data.text) formData.append("text", data.text);
    if (data.image) formData.append("chatImage", data.image);
    if (data.file) formData.append("chatFile", data.file);
    if (data.replyToId) formData.append("replyToId", data.replyToId);

    return this.baseApi.request<CommandMessageResponseDto>(
      "/api/command_chat/send",
      {
        method: "POST",
        body: formData,
      },
    );
  }

  async updateMessage(
    messageId: string,
    text: string,
  ): Promise<CommandMessageResponseDto> {
    return this.baseApi.request<CommandMessageResponseDto>(
      `/api/command_chat/messages/${messageId}`,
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
      `/api/command_chat/messages/${messageId}`,
      { method: "DELETE" },
    );
  }

  async toggleReaction(data: {
    messageId: string;
    emoji: string;
  }): Promise<{ success: boolean }> {
    return this.baseApi.request<{ success: boolean }>(
      `/api/command_chat/${data.messageId}/reactions`,
      {
        method: "POST",
        body: JSON.stringify({ emoji: data.emoji }),
      },
    );
  }

  async pinMessage(messageId: string): Promise<CommandMessageResponseDto> {
    return this.baseApi.request<CommandMessageResponseDto>(
      `/api/command_chat/pin/${messageId}/to_pin`,
      { method: "PATCH" },
    );
  }

  async unpinMessage(
    messageId: string,
  ): Promise<{ success: boolean; messageId?: string }> {
    return this.baseApi.request<{ success: boolean; messageId?: string }>(
      `/api/command_chat/pin/${messageId}/un_pin`,
      { method: "PATCH" },
    );
  }

  async getPinnedMessage(
    groupId: string,
  ): Promise<CommandMessageResponseDto | null> {
    return this.baseApi.request<CommandMessageResponseDto | null>(
      `/api/command_chat/${groupId}/pinned`,
      { method: "GET" },
    );
  }
}

export const commandChat = new CommandChatApi();

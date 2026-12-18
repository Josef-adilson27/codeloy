import { baseApi } from "../base_api/base_api";
import {
  CreateTeamPayload,
  InviteTeamMembersPayload,
  SendTeamMessagePayload,
  TeamDto,
  TeamInvitationDto,
  TeamMessageDto,
  TeamMessageHistoryDto,
  TeamSearchUser,
  UpdateTeamPayload,
} from "./types";

class TeamsApi {
  private readonly api = baseApi;

  async searchUsersForInvite(
    query: string,
    teamId?: string,
  ): Promise<TeamSearchUser[]> {
    const params = new URLSearchParams();
    if (query.trim()) params.append("q", query.trim());
    if (teamId) params.append("teamId", teamId);
    const qs = params.toString();

    return this.api.request<TeamSearchUser[]>(
      `/api/teams/users/search${qs ? `?${qs}` : ""}`,
      { method: "GET" },
    );
  }

  async getMyTeams(): Promise<TeamDto[]> {
    return this.api.request<TeamDto[]>("/api/teams", { method: "GET" });
  }

  async getTeamById(teamId: string): Promise<TeamDto> {
    return this.api.request<TeamDto>(`/api/teams/${teamId}`, { method: "GET" });
  }

  async createTeam(payload: CreateTeamPayload): Promise<TeamDto> {
    return this.api.request<TeamDto>("/api/teams", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  async updateTeam(
    teamId: string,
    payload: UpdateTeamPayload,
  ): Promise<TeamDto> {
    return this.api.request<TeamDto>(`/api/teams/${teamId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  }

  async deleteTeam(
    teamId: string,
  ): Promise<{ success: boolean; teamId: string }> {
    return this.api.request<{ success: boolean; teamId: string }>(
      `/api/teams/${teamId}`,
      { method: "DELETE" },
    );
  }

  async inviteMembers(
    teamId: string,
    payload: InviteTeamMembersPayload,
  ): Promise<{ invitedCount: number; skippedCount: number }> {
    return this.api.request<{ invitedCount: number; skippedCount: number }>(
      `/api/teams/${teamId}/invitations`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  }

  async cancelInvitation(
    teamId: string,
    invitationId: string,
  ): Promise<{ success: boolean }> {
    return this.api.request<{ success: boolean }>(
      `/api/teams/${teamId}/invitations/${invitationId}`,
      { method: "DELETE" },
    );
  }

  async leaveTeam(
    teamId: string,
    reason: string,
  ): Promise<{ success: boolean }> {
    return this.api.request<{ success: boolean }>(
      `/api/teams/${teamId}/leave`,
      {
        method: "POST",
        body: JSON.stringify({ reason }),
      },
    );
  }

  async removeMember(
    teamId: string,
    memberUserId: string,
    reason: string,
  ): Promise<{ success: boolean }> {
    return this.api.request<{ success: boolean }>(
      `/api/teams/${teamId}/members/${memberUserId}`,
      {
        method: "DELETE",
        body: JSON.stringify({ reason }),
      },
    );
  }

  async getPendingInvitations(): Promise<TeamInvitationDto[]> {
    return this.api.request<TeamInvitationDto[]>("/api/teams/invitations/my", {
      method: "GET",
    });
  }

  async acceptInvitation(
    invitationId: string,
  ): Promise<{ success: boolean; teamId: string }> {
    return this.api.request<{ success: boolean; teamId: string }>(
      `/api/teams/invitations/${invitationId}/accept`,
      { method: "POST" },
    );
  }

  async rejectInvitation(
    invitationId: string,
  ): Promise<{ success: boolean; teamId: string }> {
    return this.api.request<{ success: boolean; teamId: string }>(
      `/api/teams/invitations/${invitationId}/reject`,
      { method: "POST" },
    );
  }

  async chatHistory(
    teamId: string,
    limit = 50,
    cursor?: string,
  ): Promise<TeamMessageHistoryDto> {
    const params = new URLSearchParams();
    params.append("limit", String(limit));
    if (cursor) params.append("cursor", cursor);

    return this.api.request<TeamMessageHistoryDto>(
      `/api/teams/${teamId}/messages?${params.toString()}`,
      { method: "GET" },
    );
  }

  async sendMessage(data: SendTeamMessagePayload): Promise<TeamMessageDto> {
    const formData = new FormData();
    formData.append("teamId", data.teamId);
    if (data.text) formData.append("text", data.text);
    if (data.image) formData.append("chatImage", data.image);
    if (data.file) formData.append("chatFile", data.file);
    if (data.replyToId) formData.append("replyToId", data.replyToId);

    return this.api.request<TeamMessageDto>("/api/teams/messages", {
      method: "POST",
      body: formData,
    });
  }

  async updateMessage(messageId: string, text: string): Promise<TeamMessageDto> {
    return this.api.request<TeamMessageDto>(
      `/api/teams/messages/${messageId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ text }),
      },
    );
  }

  async deleteMessage(
    messageId: string,
  ): Promise<{ success: boolean; messageId: string }> {
    return this.api.request<{ success: boolean; messageId: string }>(
      `/api/teams/messages/${messageId}`,
      { method: "DELETE" },
    );
  }

  async toggleReaction(data: {
    messageId: string;
    emoji: string;
  }): Promise<{ success: boolean }> {
    return this.api.request<{ success: boolean }>(
      `/api/teams/messages/${data.messageId}/reactions`,
      {
        method: "POST",
        body: JSON.stringify({ emoji: data.emoji }),
      },
    );
  }

  async pinMessage(messageId: string): Promise<TeamMessageDto> {
    return this.api.request<TeamMessageDto>(
      `/api/teams/messages/${messageId}/pin`,
      { method: "PATCH" },
    );
  }

  async unpinMessage(
    messageId: string,
  ): Promise<{ success: boolean; messageId?: string }> {
    return this.api.request<{ success: boolean; messageId?: string }>(
      `/api/teams/messages/${messageId}/unpin`,
      { method: "PATCH" },
    );
  }

  async getPinnedMessage(teamId: string): Promise<TeamMessageDto | null> {
    return this.api.request<TeamMessageDto | null>(
      `/api/teams/${teamId}/pinned`,
      { method: "GET" },
    );
  }
}

export const teamsApi = new TeamsApi();

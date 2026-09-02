import { baseApi } from "../base_api/base_api";
import { CreateInvitation, UserPosition } from "./types";


class Invitings {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  createJoinInvitationByTeamlead = async (data: CreateInvitation): Promise<void> => {
    return this.baseApi.request(`/api/join_invitations/create_invitation`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };
  
  acceptInvitationByDeveloper = async (requestId: string): Promise<void> => {
    return this.baseApi.request(
      `/api/join_invitations/accept_invite/${requestId}`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      },
    );
  };

  rejectInvitationByDeveloper = async (requestId: string): Promise<void> => {
    return this.baseApi.request(
      `/api/join_invitations/reject_invite/${requestId}`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      },
    );
  };

  getJoinInvitations = async (): Promise<void> => {
    return this.baseApi.request(
      `/api/join_invitations`,
      {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      },
    );
  };
  
}



export const invitings = new Invitings()
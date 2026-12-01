
import { Level } from "@/components/project_create/RolesSelector";
import { baseApi } from "../base_api/base_api";
import { UserPosition } from "../join-invitations/types";

class Requests {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  createRequestByDeveloper = async (data: {
    projectId: string;
    position: UserPosition;
    level: Level;
  }): Promise<void> => {
    return this.baseApi.request(`/api/join_requests/create_request`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  rejectJoinRequest = async (requestId: string): Promise<void> => {
    return this.baseApi.request(
      `/api/join_requests/reject_request/${requestId}`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      },
    );
  };

  acceptJoinRequest = async (requestId: string): Promise<void> => {
    return this.baseApi.request(
      `/api/join_requests/accept_request/${requestId}`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      },
    );
  };

  getJoinRequest = async (): Promise<void> => {
    return this.baseApi.request(`/api/join_requests`, {
      method: "GET",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });
  };
}

export const requests = new Requests();

import { User, UserRole } from "../auth/types";
import { baseApi } from "../base_api/base_api";
import { NotificationResponce } from "../notification/types";
import { GetFilteredUsers } from "./types";

class UsersApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getUsersByFilters = async (
    filters?: GetFilteredUsers,
  ): Promise<{
    users: User[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> => {
    return this.baseApi.request("/api/users/get_users_by_filters", {
      method: "POST",
      body: JSON.stringify(filters || {}),
    });
  };

  getUserById = async (id: string): Promise<User> => {
    return this.baseApi.request(`/api/users/get_user_by_id/${id}`, {
      method: "GET",
    });
  };

  updateUserProfile = async (data: Partial<User>): Promise<User> => {
    return this.baseApi.request("/api/users/update_user", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  };

  getUserNotifications = async (): Promise<NotificationResponce[]> => {
    return this.baseApi.request("/api/users/get_user_notifications", {
      method: "GET",
    });
  };

  deleteUserAccount = async (data: { username: string }) => {
    return this.baseApi.request("/api/users/delete_user", {
      method: "DELETE",
      body: JSON.stringify(data),
    });
  };

  getUserByName = async (data: { username: string; role?: UserRole }) => {
    const params = new URLSearchParams({ username: data.username });
    if (data.role) params.set("role", data.role);

    return this.baseApi.request(`/api/users/get_by_name?${params}`, {
      method: "GET",
    });
  };
}

export const usersApi = new UsersApi();

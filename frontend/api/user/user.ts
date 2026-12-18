
import { UserExperienceType } from "@/components/accounts/shared/experince/types";
import { User, UserRole } from "../auth/types";
import { baseApi } from "../base_api/base_api";
import { NotificationResponce } from "../notification/types";
import {

  GetFilteredUsers,

} from "./types";


class UsersApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getUsersByFilters = async (
    filters?: GetFilteredUsers,
    signal?: AbortSignal,
  ): Promise<{
    users: User[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    myRank?: number | null;
    myRating?: number | null;
  }> => {
    return this.baseApi.request("/api/users/get_users_by_filters", {
      method: "POST",
      body: JSON.stringify(filters || {}),
      signal,
    });
  };

  getUserById = async (id: string): Promise<User> => {
    return this.baseApi.request(`/api/users/get_user_by_id/${id}`, {
      method: "GET",
    });
  };

  updateUserProfile = async (
    data: Partial<Omit<User, "experience" | "languages" | "techStack">> & {
      experience?: number | string;
      languages?: string[] | string;
      techStack?: string[] | string;
    },
  ): Promise<User> => {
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
      silent: true,
    });
  };

  createExperience = async (
    data: UserExperienceType,
  ): Promise<UserExperienceType> => {
    return this.baseApi.request(`/api/users/experience`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  updateExperience = async (
    data: UserExperienceType,
  ): Promise<UserExperienceType> => {
    const payload = {
      companyName: data.companyName,
      companyLogo: data.companyLogo,
      companyUrl: data.companyUrl,
      position: data.position,
      location: data.location,
      startDate: data.startDate,
      endDate: data.endDate,
      isCurrent: data.isCurrent,
      description: data.description,
      techStack: data.techStack,
    };
    return this.baseApi.request(`/api/users/experience/${data.id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  };

  deleteExperience = async (id: string) => {
    return this.baseApi.request(`/api/users/experience/${id}`, {
      method: "DELETE",
    });
  };

  getCurrentUserExperienceList = async (): Promise<UserExperienceType[]> => {
    return this.baseApi.request(`/api/users/experience`, {
      method: "GET",
    });
  };

  getUserExperienceList = async (userId: string): Promise<UserExperienceType[]> => {
    return this.baseApi.request(`/api/users/experience/${userId}`, {
      method: "GET",
    });
  };

  getExperienceById = async (id: string): Promise<UserExperienceType> => {
    return this.baseApi.request(`/api/users/experience/detail/${id}`, {
      method: "GET",
    });
  };

}

export const usersApi = new UsersApi();
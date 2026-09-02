import { CurrentUserDataResponce, LoginData, RegisterData, RegisterResponse, User } from "./types";
import { baseApi } from "../base_api/base_api";

export class UsersAuth {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  async register(data: RegisterData): Promise<RegisterResponse> {
    return this.baseApi.request<RegisterResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async login(data:LoginData): Promise<User> {
    return this.baseApi.request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async logout(): Promise<{ success: boolean; message: string }> {
    return this.baseApi.request("/api/auth/logout", {
      method: "POST",
    });
  }

  async verifyEmail(data: { token: string }): Promise<void> {
    return this.baseApi.request("/api/auth/verify-email", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async changePassword(data: {
    oldPassword: string;
    newPassword: string;
  }): Promise<void> {
    return this.baseApi.request("/api/auth/change-password", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  getMe = async (): Promise<CurrentUserDataResponce> => {
    return this.baseApi.request("/api/auth/me", {
      method: "GET",
    });
  };

  async refreshToken() {
    return this.baseApi.request("/api/auth/refresh", {
      method: "POST",
    });
  }

  async forgotPassword(data: { email: string }) {
    return this.baseApi.request("/api/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async resetPassword(data: { newPassword: string; token: string }) {
    return this.baseApi.request("/api/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async resetTokenValidate(token: string) {
    return this.baseApi.request(
      `/api/auth/validate-reset-token?token=${encodeURIComponent(token)}`,
      {
        method: "GET",
      },
    );
  }
}

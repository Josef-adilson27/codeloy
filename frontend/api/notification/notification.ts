// lib/api/notification-api.ts
import { baseApi } from "../base_api/base_api";
import { NotificationResponce } from "./types";


class NotificationApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  deleteNotification = async (notificationId: string): Promise<void> => {
    return this.baseApi.request(`/api/notifications/${notificationId}`, {
      method: "DELETE",
    });
  };

  deleteAllNotifications = async (): Promise<{
    message: string;
    deletedCount: number;
  }> => {
    return this.baseApi.request("/api/notifications", {
      method: "DELETE",
    });
  };

  getUserNotifications = async (): Promise<NotificationResponce[]> => {
    return this.baseApi.request("/api/notifications", {
      method: "GET",
    });
  };

}

// ============================================
// ЭКСПОРТ ЭКЗЕМПЛЯРА
// ============================================
export const notificationApi = new NotificationApi();

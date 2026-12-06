import { baseApi } from "../base_api/base_api";

import { CreateUserVideo, UpdateUserVideo, YouTubeVideoResponse } from "./types";

class YouTubeApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getUserVideos = async (userId?: string): Promise<YouTubeVideoResponse[]> => {
    return this.baseApi.request(`/api/youTubeVideo/${userId}`, {
      method: "GET",
    });
  };

  addUserVideo = async (data: CreateUserVideo): Promise<YouTubeVideoResponse> => {
    return this.baseApi.request(`/api/youTubeVideo`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  updateUserVideo = async (
    videoId: string,
    data: UpdateUserVideo,
  ): Promise<YouTubeVideoResponse> => {
    return this.baseApi.request(`/api/youTubeVideo/${videoId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  };

  deleteUserVideo = async (videoId: string): Promise<{ success: boolean }> => {
    return this.baseApi.request(`/api/youTubeVideo/${videoId}`, {
      method: "DELETE",
    });
  };
}

export const youTubeApi = new YouTubeApi();

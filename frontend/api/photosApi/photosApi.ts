/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "../base_api/base_api";
import { PhotoResponse } from "./dto/photo-response.dto";

class Photos_api {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getUserPhotos = async (): Promise<PhotoResponse[]> => {
    return this.baseApi.request<PhotoResponse[]>(`/api/photos`, {
      method: "GET",
    });
  };

  uploadAvatar = async (file: File) => {
    const formData = new FormData();
    formData.append("avatar", file);
    return this.baseApi.request("/api/photos/upload_avatar", {
      method: "PATCH",
      body: formData,
    });
  };

  addPhoto = async (file: File) => {
    const formData = new FormData();
    formData.append("photo", file);
    return this.baseApi.request(`/api/photos/add_photo`, {
      method: "PATCH",
      body: formData,
    });
  };

  deletePhoto = async (photoId: string): Promise<{ success: boolean }> => {
    return this.baseApi.request<{ success: boolean }>(
      `/api/photos/photo/${photoId}`,
      {
        method: "DELETE",
      },
    );
  };

  updatePhotoDescription = async (data: {
    photoId: string;
    description: string;
  }): Promise<PhotoResponse> => {
    return this.baseApi.request< PhotoResponse>(
      `/api/photos/description/${data.photoId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ description: data.description }),
      },
    );
  };

  likePhoto = async (photoId: string): Promise<PhotoResponse> => {
    return this.baseApi.request<PhotoResponse>(
      `/api/photos/like/${photoId}`,
      {
        method: "POST",
      },
    );
  };

  createComment = async (data: {
    photoId: string;
    content: string;
  }): Promise<PhotoResponse> => {
    return this.baseApi.request<PhotoResponse>(
      `/api/photos/comment/${data.photoId}`,
      {
        method: "POST",
        body: JSON.stringify({ content: data.content }),
      },
    );
  };

  deleteComment = async (commentId: string): Promise<PhotoResponse> => {
    return this.baseApi.request<Promise<PhotoResponse>>(
      `/api/photos/comment/${commentId}`,
      {
        method: "DELETE",
      },
    );
  };

  updateComment = async (data: {
    photoId: string;
    content: string;
  }): Promise<PhotoResponse> => {
    return this.baseApi.request<Promise<PhotoResponse>>(
      `/api/photos/comment/${data.photoId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ content: data.content }),
      },
    );
  };
}

export const photosApi = new Photos_api();

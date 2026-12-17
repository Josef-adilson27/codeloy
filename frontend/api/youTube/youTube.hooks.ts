// 1. ПОЛУЧИТЬ ВИДЕО

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  CreateUserVideo,
  UpdateUserVideo,
  YouTubeVideoResponse,
} from "./types";
import { youTubeApi } from "./youTube";
import { youtubeKeys } from "../react-query-keys";

export const useGetUserVideos = (userId?: string) => {
  return useQuery<YouTubeVideoResponse[]>({
    queryKey: youtubeKeys.byUser(userId),
    queryFn: () => youTubeApi.getUserVideos(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
};

export const useAddUserVideo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateUserVideo) => youTubeApi.addUserVideo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: youtubeKeys.all() });
      toast.success("Видео добавлено в профиль");
    },
    onError: (error: Error) => {
      toast.error(error?.message || "Не удалось добавить видео");
    },
  });
};

export const useUpdateUserVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserVideo }) =>
      youTubeApi.updateUserVideo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: youtubeKeys.all() });
    },
    onError: (error: Error) => {
      toast.error(error?.message || "Не удалось обновить видео");
    },
  });
};

export const useDeleteUserVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (videoId: string) => youTubeApi.deleteUserVideo(videoId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: youtubeKeys.all() });
      toast.success("Видео удалено");
    },
    onError: (error: Error) => {
      toast.error(error?.message || "Не удалось удалить видео");
    },
  });
};

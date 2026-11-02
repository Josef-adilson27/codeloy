
// ============================================
// 1. ПОЛУЧИТЬ ВИДЕО

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CreateUserVideo, UpdateUserVideo, YouTubeVideoResponse } from "./types";
import { youTubeApi } from "./youTube";

// ============================================
export const useGetUserVideos = (userId: string) => {
  return useQuery<YouTubeVideoResponse[]>({
    queryKey: ["user_videos"],
    queryFn: () => youTubeApi.getUserVideos(userId),
    enabled: !!userId,
  });
};

export const useAddUserVideo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateUserVideo) => youTubeApi.addUserVideo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_videos"] });
    },
  });
};

// ============================================
// 3. ОБНОВИТЬ ВИДЕО
// ============================================
export const useUpdateUserVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserVideo }) =>
      youTubeApi.updateUserVideo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_videos"] });
    },
  });
};


export const useDeleteUserVideo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (videoId: string) => youTubeApi.deleteUserVideo(videoId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_videos"] });
    },
  });
};
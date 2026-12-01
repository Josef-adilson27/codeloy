/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryResult,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { photosApi } from "./photo_api";
import { authKeys, photoKeys } from "../react-query-keys";
import { PhotoResponse } from "./types";



export function useUploadUserAvatar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: photosApi.uploadAvatar,
    onSuccess: (res: { avatar?: string }) => {
      queryClient.setQueryData(
        authKeys.currentUser(),
        (old: { user?: { avatar?: string } } | undefined) =>
          old?.user && res?.avatar
            ? { ...old, user: { ...old.user, avatar: res.avatar } }
            : old,
      );
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка");
    },
  });
}

export const useAddPhoto = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: photosApi.addPhoto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: photoKeys.all() });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Ошибка добавления фото");
    },
  });
};

export const useGetUserPhotos = (): UseQueryResult<PhotoResponse[], Error> => {
  return useQuery<PhotoResponse[]>({
    queryKey: photoKeys.all(),
    queryFn: () => photosApi.getUserPhotos(),
   staleTime: 5 * 60 * 1000,  
    gcTime: 30 * 60 * 1000,    
    refetchOnMount: false,   
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,  
  });
};

export const useGetUserPhotosByUserId = (
  userId: string,
): UseQueryResult<PhotoResponse[], Error> => {
  return useQuery<PhotoResponse[]>({
    queryKey: photoKeys.byUser(userId),
    queryFn: () => photosApi.getUserPhotosByUserId(userId),
    enabled: Boolean(userId),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
};

export const useDeletePhoto = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: photosApi.deletePhoto,
    onSuccess: () => {
      toast.success("Фото удалено");
      queryClient.invalidateQueries({
        queryKey: photoKeys.all(),
      });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Ошибка удаления фото");
    },
  });
};

export const useUpdatePhotoDescription = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: photosApi.updatePhotoDescription,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: photoKeys.all() });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось сохранить описание");
    },
  });
};

export const useLikePhoto = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: photosApi.likePhoto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: photoKeys.all() });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Ошибка");
    },
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: photosApi.createComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: photoKeys.all() });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Ошибка");
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: photosApi.updateComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: photoKeys.all() });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось сохранить описание");
    },
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: photosApi.deleteComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: photoKeys.all() });
    },
  });
};

"use client";

import { User } from "@/api/auth/types";
import { useGetUserPhotos } from "@/api/photos/photos.hooks";
import { PhotoGallerySection } from "../shared/photos/PhotoGallerySection";

export const UserPhotosSection = ({ user }: { user?: User }) => {
  const {
    data: photos = [],
    isLoading,
    error,
    refetch,
    isError,
  } = useGetUserPhotos(user?.id);

  return (
    <PhotoGallerySection
      photos={photos}
      isLoading={isLoading}
      errorMessage={
        isError || error
          ? error?.message || "Не удалось загрузить фотографии"
          : null
      }
      onRetry={() => refetch()}
    />
  );
};

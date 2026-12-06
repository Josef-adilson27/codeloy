"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useAddPhoto, useGetUserPhotos } from "@/api/photos/photos.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { PhotoGallerySection } from "../shared/photos/PhotoGallerySection";
import { AccountPhotoUploadBlock } from "./photos/AccountPhotoUploadBlock";
import { AccountUploadCaptionModal } from "./photos/AccountUploadCaptionModal";

export const AccountPhotosSection = () => {
  
  const { user } = useAppUserData();

  const {
    data: photos = [],
    isLoading,
    error,
    refetch,
    isError,
  } = useGetUserPhotos(user.id);

  const [pendingUpload, setPendingUpload] = useState<{
    file: File;
    previewUrl: string;
  } | null>(null);

  const uploadPhoto = useAddPhoto();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Пожалуйста, выберите изображение");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Файл не должен превышать 5MB");
      return;
    }

    setPendingUpload({ file, previewUrl: URL.createObjectURL(file) });
  };

  return (
    <>
      <PhotoGallerySection
        photos={photos}
        isLoading={isLoading}
        errorMessage={
          isError || error
            ? error?.message || "Не удалось загрузить фотографии"
            : null
        }
        onRetry={() => refetch()}
        showCount
        uploadSlot={
          <AccountPhotoUploadBlock
            onSelectFile={handleFileChange}
            disabled={uploadPhoto.isPending}
          />
        }
      />

      {pendingUpload && (
        <AccountUploadCaptionModal
          previewUrl={pendingUpload.previewUrl}
          isUploading={uploadPhoto.isPending}
          onCancel={() => {
            URL.revokeObjectURL(pendingUpload.previewUrl);
            setPendingUpload(null);
          }}
          onConfirm={async (description) => {
            try {
              await uploadPhoto.mutateAsync({
                file: pendingUpload.file,
                description,
              });
              URL.revokeObjectURL(pendingUpload.previewUrl);
              setPendingUpload(null);
            } catch {
              // ошибка уже показана тостом внутри useAddPhoto
            }
          }}
        />
      )}
    </>
  );
};
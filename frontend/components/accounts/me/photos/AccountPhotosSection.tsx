"use client";
import { useState } from "react";
import { useAddPhoto, useGetUserPhotos } from "@/api/photos/photos.hooks";
import { toast } from "sonner";
import { FiImage } from "react-icons/fi";

import { AccountPhotoUploadBlock } from "./AccountPhotoUploadBlock";
import { PhotoResponse } from "@/api/photos/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { SelectedPhotoModal } from "../../shared/photos/selectedPhotoModal/SelectedPhotoModal";
import { SharedPhotoGrid } from "../../shared/photos/SharedPhotoGrid";
import { AccountUploadCaptionModal } from "./AccountUploadCaptionModal";
import { ProfileSectionWrapper_shared } from "../../shared/ProfileSectionWrapper_shared";

export const AccountPhotosSection = () => {
  const { user } = useAppUserData();

  const {
    data: photos = [],
    isLoading,
    error,
    refetch,
    isError,
  } = useGetUserPhotos(user.id);

  const [selectedPhoto, setSelectedPhoto] = useState<PhotoResponse | null>(
    null,
  );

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

  const countBadge =
    !isLoading && !isError ? (
      <span className="text-xs text-gray-500 tabular-nums">
        {photos.length} фото
      </span>
    ) : null;

  return (
    <>
      <ProfileSectionWrapper_shared
        title="Фотографии"
        subtitle="Моменты рабочего процесса, командные встречи и проекты"
        icon={FiImage}
        headerAction={countBadge}
      >
        {isLoading ? (
          <SkeletonFactory type="account.photos" />
        ) : isError || error ? (
          <div className="flex flex-col items-center justify-center gap-3 p-6 bg-red-500/10 border border-red-500/20 rounded-xl text-center">
            <p className="text-red-400 text-sm">
              {error?.message || "Не удалось загрузить фотографии"}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition text-sm"
            >
              Попробовать снова
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[600px] overflow-y-auto p-0.5 custom-scroll">
            <AccountPhotoUploadBlock
              onSelectFile={handleFileChange}
              disabled={uploadPhoto.isPending}
            />
            {photos.map((photo) => (
              <SharedPhotoGrid
                key={photo.id}
                photo={photo}
                onOpen={() => setSelectedPhoto(photo)}
              />
            ))}
          </div>
        )}
      </ProfileSectionWrapper_shared>

      {pendingUpload && (
        <AccountUploadCaptionModal
          previewUrl={pendingUpload.previewUrl}
          isUploading={uploadPhoto.isPending}
          onCancel={() => {
            URL.revokeObjectURL(pendingUpload.previewUrl);
            setPendingUpload(null);
          }}
          onConfirm={async () => {
            try {
              await uploadPhoto.mutateAsync(pendingUpload.file);
              URL.revokeObjectURL(pendingUpload.previewUrl);
              setPendingUpload(null);
            } catch {
              // ошибка уже показана тостом внутри useAddPhoto
            }
          }}
        />
      )}

      {selectedPhoto && (
        <SelectedPhotoModal
          selectedPhoto={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </>
  );
};

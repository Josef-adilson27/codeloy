"use client";

import { useState } from "react";
import { useAddPhoto, useGetUserPhotos } from "@/api/photos/photos.hooks";
import { toast } from "sonner";
import { FiImage } from "react-icons/fi";
import { EditableSection } from "@/components/common/form/EditableSection";
import { PhotoResponse } from "@/api/photosApi/photo-response.dto";
import { UploadBlock } from "./UploadBlock";
import { PhotoGrid } from "./PhotoGrid";
import { UploadCaptionModal } from "./UploadCaptionModal";
import { SelectedPhotoModal } from "./selectedPhotoModal/SelectedPhotoModal";
import { AccountPhotosSkeleton } from "@/components/skeletons/AccountSectionSkeletons";

export const ProfilePhotos = () => {
  const { data: photos = [], isLoading, error, refetch, isError } =
    useGetUserPhotos();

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
      <EditableSection
        title="Фотографии"
        subtitle="Моменты рабочего процесса, командные встречи и проекты"
        icon={FiImage}
        headerAction={countBadge}
      >
        {isLoading ? (
          <AccountPhotosSkeleton />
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
            <UploadBlock
              onSelectFile={handleFileChange}
              disabled={uploadPhoto.isPending}
            />

            {photos.map((photo) => (
              <PhotoGrid
                key={photo.id}
                photo={photo}
                onOpen={() => setSelectedPhoto(photo)}
              />
            ))}
          </div>
        )}
      </EditableSection>

      {pendingUpload && (
        <UploadCaptionModal
          previewUrl={pendingUpload.previewUrl}
          isUploading={uploadPhoto.isPending}
          onCancel={() => {
            URL.revokeObjectURL(pendingUpload.previewUrl);
            setPendingUpload(null);
          }}
          onConfirm={async (description) => {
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

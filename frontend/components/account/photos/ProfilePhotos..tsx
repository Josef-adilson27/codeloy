// components/ProfilePhotos.tsx
"use client";

import { useState } from "react";

import { useAddPhoto, useGetUserPhotos } from "@/api/photosApi/photos.hooks";
import { toast } from "sonner";

import { PhotoResponse } from "@/api/photosApi/dto/photo-response.dto";
import { UploadBlock } from "./UploadBlock";
import { PhotoGrid } from "./PhotoGrid";
import { UploadCaptionModal } from "./UploadCaptionModal";
import { SelectedPhotoModal } from "./selectedPhotoModal/SelectedPhotoModal";

export const ProfilePhotos = () => {
  const {
    data: photos,
    isLoading,
    error,
    refetch,
    isError,
    isSuccess,
    status,
  } = useGetUserPhotos();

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

    // сначала показываем превью и просим подпись, загружаем только после подтверждения
    setPendingUpload({ file, previewUrl: URL.createObjectURL(file) });
  };

  // 1. Проверка на загрузку
  if (isLoading) {
    return (
      <div className="space-y-6 py-12">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-white tracking-tight">
            Моменты
          </h3>
          <div className="w-8 h-5 bg-gray-700/50 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="aspect-square rounded-lg bg-gray-800/50 animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  // 2. Проверка на ошибку
  if (isError || error) {
    return (
      <div className="space-y-6 py-12">
        <div className="flex flex-col items-center justify-center gap-4 p-8 bg-red-500/10 border border-red-500/20 rounded-xl">
          <p className="text-red-400 text-sm">
            {error?.message || "Не удалось загрузить фотографии"}
          </p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition text-sm"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  // 3. Проверка: есть ли данные (хотя бы пустой массив)
  if (!photos) {
    return (
      <div className="space-y-6 py-12">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-white tracking-tight">
            Моменты
          </h3>
          <span className="text-sm text-gray-500">0</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <UploadBlock
            onSelectFile={handleFileChange}
            disabled={uploadPhoto.isPending}
          />
        </div>
        <p className="text-center text-gray-500 text-sm py-8">
          У вас пока нет фотографий
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 py-12">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-white tracking-tight">
            Фото
          </h3>
          <span className="text-sm text-gray-500">{photos.length}</span>
        </div>
      </div>

      {/* ✅ СЕТКА С ПРАВИЛЬНЫМ СКРОЛЛОМ */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 max-h-[600px] overflow-y-auto p-1 custom-scroll">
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
      
      {/* Модалки */}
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
    </div>
  );
};

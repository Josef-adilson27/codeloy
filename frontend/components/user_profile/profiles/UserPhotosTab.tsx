"use client";

import { useGetUserPhotosByUserId } from "@/api/photos/photos.hooks";
import { PhotoResponse } from "@/api/photos/types";
import { PhotoGrid } from "@/components/account/photos/PhotoGrid";
import { SelectedPhotoModal } from "@/components/account/photos/selectedPhotoModal/SelectedPhotoModal";
import { EditableSection } from "@/components/common/form/EditableSection";
import { AccountPhotosSkeleton } from "@/components/skeletons/AccountSectionSkeletons";
import { useState } from "react";
import { FiImage } from "react-icons/fi";

interface UserPhotosTabProps {
  userId: string;
  initialPhotos?: PhotoResponse[];
}

export const UserPhotosTab = ({
  userId,
  initialPhotos,
}: UserPhotosTabProps) => {
  const {
    data: fetchedPhotos,
    isLoading,
    isError,
    refetch,
  } = useGetUserPhotosByUserId(userId);

  const photos = fetchedPhotos ?? initialPhotos ?? [];
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoResponse | null>(
    null,
  );

  return (
    <>
      <EditableSection
        title="Фотографии"
        subtitle="Моменты рабочего процесса, командные встречи и проекты"
        icon={FiImage}
        headerAction={
          !isLoading ? (
            <span className="text-xs text-gray-500 tabular-nums">
              {photos.length} фото
            </span>
          ) : null
        }
      >
        {isLoading && !initialPhotos ? (
          <AccountPhotosSkeleton />
        ) : isError && !initialPhotos?.length ? (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
            <span>Не удалось загрузить фотографии</span>
            <button
              type="button"
              onClick={() => refetch()}
              className="text-blue-400 transition hover:text-blue-300"
            >
              Повторить
            </button>
          </div>
        ) : photos.length === 0 ? (
          <div className="flex flex-col items-center text-center py-8 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
            <div className="w-11 h-11 rounded-full bg-gray-800/80 flex items-center justify-center mb-3">
              <FiImage className="w-5 h-5 text-gray-500" />
            </div>
            <p className="text-sm font-medium text-gray-200">
              Фотографий пока нет
            </p>
            <p className="text-xs text-gray-500 mt-1 max-w-xs">
              Пользователь ещё не добавил фотографии в профиль
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[600px] overflow-y-auto p-0.5 custom-scroll">
            {photos.map((photo:PhotoResponse) => (
              <PhotoGrid
                key={photo.id}
                photo={photo}
                onOpen={() => setSelectedPhoto(photo)}
              />
            ))}
          </div>
        )}
      </EditableSection>

      {selectedPhoto && (
        <SelectedPhotoModal
          selectedPhoto={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </>
  );
};

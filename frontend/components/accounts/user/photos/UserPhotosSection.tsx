"use client";

import { useState } from "react";

import { FiImage } from "react-icons/fi";
import { ProfileSectionWrapper_shared } from "@/components/accounts/shared/ProfileSectionWrapper_shared";

import { SharedPhotoGrid } from "../../shared/photos/SharedPhotoGrid";

import { SelectedPhotoModal } from "../../shared/photos/selectedPhotoModal/SelectedPhotoModal";

import { PhotoResponse } from "@/api/photos/types";
import { User } from "@/api/auth/types";
import { useGetUserPhotos } from "@/api/photos/photos.hooks";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { SharedEmptyState } from "../../shared/SharedEmptyState";

export const UserPhotosSection = ({ user }: { user?: User }) => {
  const {
    data: photos = [],
    isLoading,
    error,
    refetch,
    isError,
  } = useGetUserPhotos(user?.id);

  const [selectedPhoto, setSelectedPhoto] = useState<PhotoResponse | null>(
    null,
  );

  return (
    <>
      <ProfileSectionWrapper_shared
        title="Фотографии"
        subtitle="Моменты рабочего процесса, командные встречи и проекты"
        icon={FiImage}
        headerAction={""}
      >
        {isLoading ? (
          <SkeletonFactory type="account.photos" />
        ) : photos.length === 0 ? (
          <SharedEmptyState
            icon={FiImage}
            title="Фотографии  пока не добавлены"
            subTitle=""
          />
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

      {selectedPhoto && (
        <SelectedPhotoModal
          selectedPhoto={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </>
  );
};

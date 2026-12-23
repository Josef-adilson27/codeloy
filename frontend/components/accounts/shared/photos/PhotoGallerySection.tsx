"use client";
import { ReactNode, useRef, useState } from "react";
import { FiImage } from "react-icons/fi";
import { PhotoResponse } from "@/api/photos/types";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { ProfileErrorState } from "../layout/ProfileErrorState";
import { ProfileSection } from "../layout/ProfileSection";
import { SharedPhotoGrid } from "./SharedPhotoGrid";
import { SelectedPhotoModal } from "./selectedPhotoModal/SelectedPhotoModal";
import Image from "next/image";

interface PhotoGallerySectionProps {
  photos: PhotoResponse[];
  isLoading: boolean;
  errorMessage?: string | null;
  onRetry: () => void;
  uploadSlot?: ReactNode;
  showCount?: boolean;
}

export const PhotoGallerySection = ({
  photos,
  isLoading,
  errorMessage = null,
  onRetry,
  uploadSlot,
  showCount = false,
}: PhotoGallerySectionProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const selectedPhoto =
    selectedPhotoId !== null
      ? (photos.find((photo) => photo.id === selectedPhotoId) ?? null)
      : null;

  const countBadge =
    showCount && !isLoading && !errorMessage ? (
      <span className="text-xs text-gray-500 tabular-nums">
        {photos.length} фото
      </span>
    ) : null;

  return (
    <>
      <ProfileSection
        title="Фотографии"
        subtitle="Моменты рабочего процесса, командные встречи и проекты"
        icon={FiImage}
        headerAction={countBadge}
      >
        {isLoading ? (
          <SkeletonFactory type="account.photos" />
        ) : errorMessage ? (
          <ProfileErrorState onRetry={onRetry} />
        ) : photos.length === 0 && !uploadSlot ? (
          <ProfileEmptyState
            icon={FiImage}
            title="Фотографии пока не добавлены"
          />
        ) : (
          <div
            ref={scrollContainerRef}
            className="grid grid-cols-2 sm:grid-cols-1 lg:grid-cols-7 gap-3 overflow-y-auto p-0.5 custom-scroll"
          >
            {uploadSlot}
            {photos.map((photo) => (
              <SharedPhotoGrid
                key={photo.id}
                photo={photo}
                scrollRootRef={scrollContainerRef}
                onOpen={() => setSelectedPhotoId(photo.id)}
              />
            ))}
          </div>
        )}
      </ProfileSection>
      {selectedPhoto && (
        <SelectedPhotoModal
          selectedPhoto={selectedPhoto}
          photos={photos}
          onSelectPhoto={(photo) => setSelectedPhotoId(photo.id)}
          onClose={() => setSelectedPhotoId(null)}
        />
      )}
    </>
  );
};

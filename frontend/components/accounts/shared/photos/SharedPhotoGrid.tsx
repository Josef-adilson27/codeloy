"use client";

import { PhotoResponse } from "@/api/photos/types";
import { SkeletonBlock } from "@/components/skeletons/SkeletonBase";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useInView } from "@/hooks/dom/useInViews";

import Image from "next/image";
import { RefObject, useState } from "react";
import { FiHeart, FiImage, FiMessageCircle } from "react-icons/fi";

interface PhotoGridProps {
  photo: PhotoResponse;
  scrollRootRef?: RefObject<Element | null>;
  onOpen: () => void;
}

export function SharedPhotoGrid({
  photo,
  scrollRootRef,
  onOpen,
}: PhotoGridProps) {
  const { user } = useAppUserData();
  const { ref, isInView } = useInView<HTMLButtonElement>({
    rootRef: scrollRootRef,
    rootMargin: "120px 0px",
  });
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const isLiked = photo.likes?.some((like) => like.user.id === user?.id) ?? false;
  const normalizedUrl = typeof photo.url === "string" ? photo.url.trim() : "";
  const isLoaded = loadedUrl === normalizedUrl;
  const hasError = !normalizedUrl || failedUrl === normalizedUrl;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      className="group relative aspect-square w-full rounded-lg overflow-hidden bg-gray-900 border border-gray-800/80 hover:border-gray-700 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50"
    >
      {!isInView ? (
        <SkeletonBlock radius="none" className="w-full h-full" />
      ) : hasError ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-1 bg-gray-900/90 text-gray-500">
          <FiImage className="w-6 h-6" />
          <span className="text-[11px]">Недоступно</span>
        </div>
      ) : (
        <>
          {!isLoaded && (
            <SkeletonBlock
              radius="none"
              className="absolute inset-0 w-full h-full"
            />
          )}
          <Image
            src={normalizedUrl}
            alt={photo.discription || "Фото"}
            fill
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            onLoad={() => setLoadedUrl(normalizedUrl)}
            onError={() => setFailedUrl(normalizedUrl)}
            className={`object-cover transition-all duration-300 group-hover:scale-[1.03] ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      )}

      {/* Градиент снизу */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Лайки и комментарии */}
      <div className="absolute bottom-2 left-2.5 flex items-center gap-3 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity pointer-events-none">
        <span className="flex items-center gap-1 text-xs font-medium tabular-nums">
          <FiHeart
            className={`w-3.5 h-3.5 ${
              isLiked ? "fill-red-500 stroke-red-500" : "stroke-gray-300"
            }`}
          />
          {photo.likes?.length || 0}
        </span>
        <span className="flex items-center gap-1 text-xs font-medium tabular-nums">
          <FiMessageCircle className="w-3.5 h-3.5" />
          {photo.comments?.length || 0}
        </span>
      </div>
    </button>
  );
}
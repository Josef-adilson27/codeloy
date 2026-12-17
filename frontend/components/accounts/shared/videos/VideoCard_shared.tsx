"use client";

import { YouTubeVideoResponse } from "@/api/youTube/types";
import { memo, useState } from "react";
import {
  FaYoutube,
  FaCirclePlay,
  FaClock,
  FaEye,
  FaThumbsUp,
  FaComment,
  FaCalendar,
  FaEyeSlash,
  FaCheck,
  FaPen,
  FaTrash,
} from "react-icons/fa6";
import {  formatDuration, formatViews } from "./utils";
import { VIDEO_TYPE_COLORS, VIDEO_TYPE_LABELS } from "./constants";
import { formatDate } from "@/helpers/helpers";
import Image from "next/image";
import CardTagsList from "@/components/ui/tagLists/CardTagsList";
import { SkeletonBlock } from "@/components/skeletons/SkeletonBase";
import { useInView } from "@/hooks/dom/useInViews";


interface VideoCardProps {
  video: YouTubeVideoResponse;
  onOpen: (video: YouTubeVideoResponse) => void;
  onEdit?: (video: YouTubeVideoResponse) => void;
  onDelete?: (video: YouTubeVideoResponse) => void;
  onToggleVisibility?: (video: YouTubeVideoResponse) => void;
  isOwner: boolean;
}

// ============================================
// КОМПОНЕНТ
// ============================================
export const VideoCard_shared = memo(function VideoCard({
  video,
  onOpen,
  onEdit,
  onDelete,
  onToggleVisibility,
  isOwner,
}: VideoCardProps) {

  const { ref: cardRef, isInView } = useInView<HTMLDivElement>({
    rootMargin: "150px 0px",
  });
  
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const normalizedThumb =
    typeof video.thumbnail === "string" ? video.thumbnail.trim() : "";
  const thumbnailFailed = !normalizedThumb || failedSrc === normalizedThumb;
  const isThumbLoaded = loadedSrc === normalizedThumb;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(video);
    }
  };

  const handleAction = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    action();
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`Смотреть: ${video.title}`}
      onClick={() => onOpen(video)}
      onKeyDown={handleKeyDown}
      className="
        group relative bg-gray-900/50 border border-gray-800 rounded-xl
        overflow-hidden transition-all duration-200 flex flex-col
        hover:border-blue-500/50 hover:shadow-lg hover:shadow-black/25
        focus-visible:border-blue-500/50 focus-visible:ring-2 focus-visible:ring-blue-500/40
        outline-none cursor-pointer
      "
    >
      {/* Превью */}
      <div className="relative aspect-video bg-gray-950 overflow-hidden">
        {!isInView ? (
          <SkeletonBlock radius="none" className="w-full h-full" />
        ) : thumbnailFailed ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
            <FaYoutube className="w-10 h-10 text-gray-700" />
          </div>
        ) : (
          <>
            {!isThumbLoaded && (
              <SkeletonBlock
                radius="none"
                className="absolute inset-0 w-full h-full"
              />
            )}
            <Image
              fill
              src={normalizedThumb}
              alt={video.title}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-all duration-300 group-hover:scale-105 ${
                isThumbLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setLoadedSrc(normalizedThumb)}
              onError={() => setFailedSrc(normalizedThumb)}
            />
          </>
        )}

        {/* Оверлей с кнопкой Play */}
        <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/40 transform scale-90 group-hover:scale-100 transition-transform">
            <FaCirclePlay className="w-5 h-5 text-white ml-0.5" />
          </div>
        </div>

        {/* Длительность */}
        {video.duration > 0 && (
          <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 rounded text-xs text-white font-medium flex items-center gap-1 tabular-nums">
            <FaClock className="w-2.5 h-2.5" />
            {formatDuration(video.duration)}
          </div>
        )}

        {/* Тип видео */}
        <div
          className={`
            absolute top-2 left-2 px-2 py-0.5 rounded-md text-xs font-medium border backdrop-blur-sm
            ${VIDEO_TYPE_COLORS[video.videoType]}
          `}
        >
          {VIDEO_TYPE_LABELS[video.videoType]}
        </div>

        {isOwner && !video.isVisible && (
          <div className="absolute top-2 right-2 px-2 py-0.5 bg-gray-900/90 border border-gray-700 rounded-md text-xs text-gray-300 flex items-center gap-1">
            <FaEyeSlash className="w-3 h-3" />
            Скрыто
          </div>
        )}

        {isOwner && (onEdit || onDelete || onToggleVisibility) && (
          <div
            className="
              absolute bottom-2 left-2 flex gap-1.5
              opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity
            "
            onClick={(e) => e.stopPropagation()}
          >
            {onToggleVisibility && (
              <button
                type="button"
                onClick={(e) =>
                  handleAction(e, () => onToggleVisibility(video))
                }
                className="p-2 bg-black/80 hover:bg-gray-800 rounded-lg text-gray-300 hover:text-white transition"
                title={video.isVisible ? "Скрыть видео" : "Показать видео"}
                aria-label={video.isVisible ? "Скрыть видео" : "Показать видео"}
              >
                {video.isVisible ? (
                  <FaEyeSlash className="w-3.5 h-3.5" />
                ) : (
                  <FaCheck className="w-3.5 h-3.5 text-emerald-400" />
                )}
              </button>
            )}
            {onEdit && (
              <button
                type="button"
                onClick={(e) => handleAction(e, () => onEdit(video))}
                className="p-2 bg-black/80 hover:bg-gray-800 rounded-lg text-gray-300 hover:text-blue-400 transition"
                title="Редактировать"
                aria-label={`Редактировать ${video.title}`}
              >
                <FaPen className="w-3.5 h-3.5" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={(e) => handleAction(e, () => onDelete(video))}
                className="p-2 bg-black/80 hover:bg-red-600/80 rounded-lg text-gray-300 hover:text-white transition"
                title="Удалить"
                aria-label={`Удалить ${video.title}`}
              >
                <FaTrash className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Инфо */}
      <div className="p-3.5 space-y-2 flex-1 flex flex-col">
        <h4 className="text-sm font-medium text-white line-clamp-2 leading-snug">
          {video.title}
        </h4>

        {video.description && (
          <p className="text-xs text-gray-400 line-clamp-2">
            {video.description}
          </p>
        )}

        <CardTagsList
          tags={video.tags}
          maxVisible={3}
          color="gray"
          size="xs"
          emptyText={null}
          className="mt-0"
        />

        {/* Метрики */}
        <div className="flex items-center gap-3 text-xs text-gray-500 pt-2 mt-auto border-t border-gray-800 tabular-nums">
          <span className="flex items-center gap-1" title="Просмотры">
            <FaEye className="w-3 h-3" />
            {formatViews(video.viewsCount)}
          </span>
          <span className="flex items-center gap-1" title="Лайки">
            <FaThumbsUp className="w-3 h-3" />
            {formatViews(video.likesCount)}
          </span>
          <span className="flex items-center gap-1" title="Комментарии">
            <FaComment className="w-3 h-3" />
            {video.commentsCount}
          </span>
          <span
            className="flex items-center gap-1 ml-auto"
            title={formatDate(video.createdAt)}
          >
            <FaCalendar className="w-3 h-3" />
            {formatDate(video.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
});
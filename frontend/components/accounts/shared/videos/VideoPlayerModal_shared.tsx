import { useEffect } from "react";
import {
  FaCalendar,
  FaComment,
  FaEye,
  FaThumbsUp,
  FaXmark,
} from "react-icons/fa6";


import { YouTubeVideoResponse } from "@/api/youTube_api/types";
import { formatDate } from "@/helpers/helpers";

interface VideoPlayerModalProps {
  video: YouTubeVideoResponse;
  onClose: () => void;
}

export const VideoPlayerModal_shared = ({ video, onClose }: VideoPlayerModalProps) => {
  // Esc закрывает окно, фон под ним не прокручивается
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2.5 sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-w-4xl w-full max-h-[92vh] overflow-y-auto custom-scroll bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-video bg-black">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base sm:text-lg font-semibold text-white flex-1">
              {video.title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть"
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition shrink-0"
            >
              <FaXmark className="w-4 h-4" />
            </button>
          </div>

          {video.description && (
            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
              {video.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-400 pt-2 border-t border-gray-800 tabular-nums">
            <span className="flex items-center gap-1.5">
              <FaEye className="w-3.5 h-3.5" />
              {video.viewsCount.toLocaleString("ru-RU")}
            </span>
            <span className="flex items-center gap-1.5">
              <FaThumbsUp className="w-3.5 h-3.5" />
              {video.likesCount}
            </span>
            <span className="flex items-center gap-1.5">
              <FaComment className="w-3.5 h-3.5" />
              {video.commentsCount}
            </span>
            <span className="flex items-center gap-1.5">
              <FaCalendar className="w-3.5 h-3.5" />
              {formatDate(video.createdAt)}
            </span>
            <a
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:ml-auto text-blue-400 hover:text-blue-300 transition"
            >
              Открыть на YouTube
            </a>
          </div>

          {video.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {video.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
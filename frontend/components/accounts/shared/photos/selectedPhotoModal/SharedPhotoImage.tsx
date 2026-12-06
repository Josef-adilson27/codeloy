"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiImage,
  FiTrash2,
} from "react-icons/fi";

interface PhotoImageProps {
  url: string;
  alt: string;
  onHandlePhotoDelete: () => void;
  canDelete?: boolean;
  currentIndex?: number;
  totalCount?: number;
  onPrev?: () => void;
  onNext?: () => void;
}

export function SharedPhotoImage({
  url,
  alt,
  onHandlePhotoDelete,
  canDelete = true,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
}: PhotoImageProps) {
  const [fitMode, setFitMode] = useState<"contain" | "cover">("contain");
  const hasGalleryNav =
    typeof totalCount === "number" &&
    totalCount > 1 &&
    Boolean(onPrev || onNext);

  return (
    <div className="relative w-full md:w-[58%] bg-[#08080a] flex flex-col shrink-0">
      <div className="relative w-full h-72 sm:h-96 md:flex-1 min-h-0">
        <Image
          src={url}
          alt={alt}
          fill
          unoptimized
          className={
            fitMode === "contain" ? "  object-cover" : "  object-contain "
          }
          sizes="(max-width: 768px) 100vw, 58vw"
        />

        {hasGalleryNav && onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Предыдущее фото"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white/85 hover:text-white border border-white/10 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
        )}

        {hasGalleryNav && onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Следующее фото"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white/85 hover:text-white border border-white/10 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Нижняя панель управления изображением */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-white/[0.06] text-xs text-gray-400">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() =>
              setFitMode((prev) => (prev === "contain" ? "cover" : "contain"))
            }
            className="inline-flex items-center gap-1.5 min-h-[32px] text-gray-400 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FiImage className="w-3.5 h-3.5" />
            <span>
              {fitMode === "contain" ? "Показать целиком" : "Заполнить кадр"}
            </span>
          </button>

          {hasGalleryNav && typeof currentIndex === "number" && (
            <>
              <span aria-hidden="true" className="text-gray-600">
                ·
              </span>
              <span className="tabular-nums text-gray-400 whitespace-nowrap">
                {currentIndex + 1} / {totalCount}
              </span>
            </>
          )}
        </div>

        {canDelete && (
          <button
            type="button"
            onClick={onHandlePhotoDelete}
            className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FiTrash2 className="w-3.5 h-3.5" />
            <span>Удалить</span>
          </button>
        )}
      </div>
    </div>
  );
}

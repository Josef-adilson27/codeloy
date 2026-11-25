"use client";

import { useState } from "react";
import { FiStar, FiX } from "react-icons/fi";
import { pluralizeRu } from "./constants";

interface StarRatingProps {
  averageRating: number;
  ratingsCount: number;
  myRating: number | null;
  disabled?: boolean;
  onRate: (value: number) => void;
  onClear?: () => void;
}

export const StarRating = ({
  averageRating,
  ratingsCount,
  myRating,
  disabled = false,
  onRate,
  onClear,
}: StarRatingProps) => {
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  const activeValue = hoveredStar ?? myRating ?? Math.round(averageRating);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
      <div className="flex items-center gap-3 flex-wrap">
        <div
          className="inline-flex items-center gap-0.5"
          onMouseLeave={() => setHoveredStar(null)}
          role="group"
          aria-label="Оценка проекта от 1 до 5 звёзд"
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const isHighlighted = star <= activeValue;
            const isUserRated = hoveredStar === null && myRating !== null && star <= myRating;

            return (
              <button
                key={star}
                type="button"
                disabled={disabled}
                onMouseEnter={() => setHoveredStar(star)}
                onClick={() => {
                  if (myRating === star && onClear) {
                    onClear();
                  } else {
                    onRate(star);
                  }
                }}
                aria-label={`Поставить ${star} из 5`}
                aria-pressed={myRating === star}
                title={
                  myRating === star
                    ? "Нажмите ещё раз, чтобы снять оценку"
                    : `Оценить на ${star}`
                }
                className="p-1 rounded-md transition-transform duration-150 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
              >
                <FiStar
                  className={`w-4 h-4 transition-colors ${
                    isHighlighted
                      ? isUserRated
                        ? "text-amber-400 fill-amber-400"
                        : hoveredStar !== null
                          ? "text-amber-300 fill-amber-300/80"
                          : "text-amber-400/85 fill-amber-400/70"
                      : "text-gray-600 hover:text-amber-300/70"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 text-xs tabular-nums">
          <span className="font-semibold text-white">
            {ratingsCount > 0 ? averageRating.toFixed(1) : "0.0"}
          </span>
          <span className="text-gray-500">
            ({ratingsCount}{" "}
            {pluralizeRu(ratingsCount, ["оценка", "оценки", "оценок"])})
          </span>
        </div>
      </div>

      {myRating !== null && (
        <div className="inline-flex items-center gap-1.5 text-xs text-amber-300">
          <span>Ваша оценка: {myRating} ★</span>
          {onClear && (
            <button
              type="button"
              disabled={disabled}
              onClick={onClear}
              aria-label="Снять мою оценку"
              className="p-0.5 text-gray-400 hover:text-white transition cursor-pointer disabled:opacity-50"
            >
              <FiX className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

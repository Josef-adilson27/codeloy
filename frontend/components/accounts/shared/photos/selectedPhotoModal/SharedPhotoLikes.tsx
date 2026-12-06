"use client";

import { FiHeart, FiMessageCircle } from "react-icons/fi";

interface PhotoLikesProps {
  isLiked: boolean;
  likesCount: number;
  commentsCount: number;
  onLike: () => void;
  isPending: boolean;
}

const getRuPlural = (count: number, forms: [string, string, string]) => {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return forms[2];
  if (mod10 === 1) return forms[0];
  if (mod10 >= 2 && mod10 <= 4) return forms[1];
  return forms[2];
};

export function SharedPhotoLikes({
  isLiked,
  likesCount,
  commentsCount,
  onLike,
  isPending,
}: PhotoLikesProps) {
  const likesLabel = getRuPlural(likesCount, ["отметка", "отметки", "отметок"]);
  const commentsLabel = getRuPlural(commentsCount, [
    "комментарий",
    "комментария",
    "комментариев",
  ]);

  return (
    <div className="px-5 sm:px-6 py-3 border-b border-white/[0.07] flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={onLike}
        disabled={isPending}
        aria-pressed={isLiked}
        className={`group inline-flex items-center gap-2 min-h-[36px] px-3 py-1.5 -ml-3 rounded-lg text-sm font-medium transition-colors cursor-pointer disabled:opacity-50 ${
          isLiked
            ? "text-rose-400 hover:bg-rose-500/10"
            : "text-gray-300 hover:text-white hover:bg-white/[0.05]"
        }`}
      >
        <FiHeart
          className={`w-4 h-4 transition-transform duration-150 group-hover:scale-110 ${
            isLiked ? "fill-rose-500 text-rose-500" : "text-gray-400"
          }`}
        />
        <span className="tabular-nums">
          {likesCount} {likesLabel}
        </span>
      </button>

      <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 tabular-nums whitespace-nowrap">
        <FiMessageCircle className="w-3.5 h-3.5 text-gray-500" />
        <span>
          {commentsCount} {commentsLabel}
        </span>
      </span>
    </div>
  );
}
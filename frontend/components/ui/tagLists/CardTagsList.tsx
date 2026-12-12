"use client";

import { getTagIcon, normalizeTagList } from "@/constants/tags";
import { useMemo } from "react";
import { FiTag } from "react-icons/fi";
import { TagIcon } from "./TagIcon";


export type TagColorScheme = "blue" | "purple" | "green" | "gray";

export const TAG_COLOR_STYLES: Record<TagColorScheme, string> = {
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20",
  purple:
    "bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20",
  green:
    "bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20",
  gray: "bg-gray-800/60 text-gray-300 border-gray-700/50 hover:bg-gray-700/60",
};

export interface CardTagsListProps {
  tags: readonly string[] | string | null | undefined;
  /** Максимум видимых тегов */
  maxVisible?: number;
  /** Цветовая схема */
  color?: TagColorScheme;
  /** Размер чипа */
  size?: "xs" | "sm";
  /** Показывать иконки рядом с тегами */
  showIcons?: boolean;
  /** Показывать префикс # */
  showHash?: boolean;
  /** Текст пустого состояния (null — ничего не рендерить) */
  emptyText?: string | null;
  className?: string;
}

export const CardTagsList = ({
  tags,
  maxVisible = 5,
  color = "blue",
  size = "sm",
  showIcons = true,
  showHash = true,
  emptyText = "Теги не указаны",
  className = "mt-3",
}: CardTagsListProps) => {
  const normalized = useMemo(() => normalizeTagList(tags), [tags]);

  if (normalized.length === 0) {
    if (emptyText === null) return null;
    return (
      <div className={`flex items-center gap-1.5 text-xs text-gray-500 ${className}`}>
        <FiTag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{emptyText}</span>
      </div>
    );
  }

  const visibleTags = normalized.slice(0, maxVisible);
  const hiddenCount = normalized.length - visibleTags.length;
  const chipSpacing = size === "xs" ? "px-1.5 py-0.5 text-[11px]" : "px-2 py-0.5 text-xs";
  const iconPx = size === "xs" ? 12 : 14;

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {visibleTags.map((tag) => {
        const iconItem = getTagIcon(tag);
        return (
          <span
            key={tag}
            className={`inline-flex items-center gap-1 font-medium border rounded-md transition-colors ${chipSpacing} ${TAG_COLOR_STYLES[color]}`}
          >
            {showIcons && <TagIcon tag={iconItem ?? tag} size={iconPx} />}
            <span>{showHash ? `#${tag}` : tag}</span>
          </span>
        );
      })}
      {hiddenCount > 0 && (
        <span
          className={`font-medium bg-gray-800/80 text-gray-400 border border-gray-700/50 rounded-md cursor-help tabular-nums ${chipSpacing}`}
          title={normalized.slice(maxVisible).join(", ")}
        >
          +{hiddenCount}
        </span>
      )}
    </div>
  );
};

export default CardTagsList;

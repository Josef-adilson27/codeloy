"use client";

import { useMemo } from "react";
import { FiTag } from "react-icons/fi";

import { TagIcon } from "./TagIcon";
import { TAG_COLOR_STYLES, type TagColorScheme } from "./CardTagsList";
import { getTagIcon, normalizeTagList } from "@/constants/tags";
import TagsTextList from "./TagsTextList";


export type TagDisplayMode = "icons" | "text" | "both";

export interface PageTagsListProps {
  tags: readonly string[] | string | null | undefined;
  title?: string;
  emptyText?: string | null;
  mode?: TagDisplayMode;
  showIcons?: boolean;
  showText?: boolean;
  showHash?: boolean;
  color?: TagColorScheme;
  iconSize?: number;
  maxVisible?: number;
  className?: string;
}

export const PageTagsList = ({
  tags,
  title = "",
  emptyText = "Теги не указаны",
  mode,
  showIcons = true,
  showText = true,
  showHash = true,
  color = "gray",
  iconSize = 14,
  maxVisible,
  className = "",
}: PageTagsListProps) => {
  const normalized = useMemo(() => normalizeTagList(tags), [tags]);

  const effectiveMode: TagDisplayMode =
    mode ??
    (showIcons && showText
      ? "both"
      : showIcons
        ? "icons"
        : "text");

  if (normalized.length === 0) {
    if (emptyText === null) return null;
    return (
      <div className={`flex items-center gap-2 py-2 text-sm text-gray-500 ${className}`}>
        <FiTag className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{emptyText}</span>
      </div>
    );
  }

  const limit =
    typeof maxVisible === "number" && maxVisible > 0
      ? maxVisible
      : normalized.length;
  const visible = normalized.slice(0, limit);
  const hiddenCount = normalized.length - visible.length;

  return (
    <div className={`space-y-2.5 ${className}`}>
      {title && (
        <h3 className="text-sm font-medium text-gray-400 tracking-wider">
          {title}
        </h3>
      )}

      {effectiveMode === "text" ? (
        <TagsTextList
          tags={visible}
          variant="badges"
          prefix={showHash ? "#" : ""}
          size="xs"
          emptyText={emptyText}
        />
      ) : effectiveMode === "icons" ? (
        <div className="flex flex-wrap items-center gap-2">
          {visible.map((tag) => (
            <div
              key={tag}
              title={`${showHash ? "#" : ""}${tag}`}
              className={`inline-flex items-center justify-center p-1.5 rounded-lg border transition-colors ${TAG_COLOR_STYLES[color]}`}
            >
              <TagIcon tag={getTagIcon(tag) ?? tag} size={iconSize} />
            </div>
          ))}
          {hiddenCount > 0 && (
            <span
              className="px-2 py-0.5 text-xs text-gray-400 tabular-nums"
              title={normalized.slice(limit).join(", ")}
            >
              +{hiddenCount}
            </span>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          {visible.map((tag) => {
            const iconItem = getTagIcon(tag);
            return (
              <span
                key={tag}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-lg transition-colors ${TAG_COLOR_STYLES[color]}`}
              >
                <TagIcon tag={iconItem ?? tag} size={iconSize} />
                <span>
                  {showHash ? `#${tag}` : tag}
                </span>
              </span>
            );
          })}
          {hiddenCount > 0 && (
            <span
              className="px-2 py-1 text-xs text-gray-400 bg-gray-800/50 border border-gray-800 rounded-lg tabular-nums"
              title={normalized.slice(limit).join(", ")}
            >
              +{hiddenCount}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default PageTagsList;

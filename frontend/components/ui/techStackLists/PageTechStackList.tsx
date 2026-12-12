"use client";
import { useMemo } from "react";
import { FiCode } from "react-icons/fi";
import { TechIcon } from "./TechIcon";
import { getTechIcon, normalizeTechnolgiesList } from "@/constants/technologies";
import TechStackTextList from "./TechStackTextList";

export type TechDisplayMode = "icons" | "text" | "both";

export interface PageTechStackListProps {
  techStack: readonly string[] | string | null | undefined;
  /** Заголовок секции (передайте "" чтобы скрыть) */
  title?: string;
  /** Пустое состояние (передайте null чтобы не рендерить) */
  emptyText?: string | null;
  /** Режим отображения на динамической странице: иконки, текст или вместе */
  mode?: TechDisplayMode;
  /** Условное отображение иконок (используется если не задан mode) */
  showIcons?: boolean;
  /** Условное отображение текста (используется если не задан mode) */
  showText?: boolean;
  iconSize?: number;
  maxVisible?: number;
  className?: string;
}

export const PageTechStackList = ({
  techStack,
  title = "Технологии",
  emptyText = "Технологии не указаны",
  mode,
  showIcons = true,
  showText = true,
  iconSize = 18,
  maxVisible,
  className = "",
}: PageTechStackListProps) => {
  const normalized = useMemo(() => normalizeTechnolgiesList(techStack), [techStack]);

  const effectiveMode: TechDisplayMode =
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
        <FiCode className="w-4 h-4 shrink-0" aria-hidden="true" />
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
    <div className={`space-y-3 ${className}`}>
      {title && (
        <h3 className="text-sm font-medium text-gray-400 tracking-wider">
          {title}
        </h3>
      )}

      {effectiveMode === "text" ? (
        <TechStackTextList
          techStack={visible}
          variant="badges"
          size="sm"
          emptyText={emptyText}
        />
      ) : effectiveMode === "icons" ? (
        <div className="flex flex-wrap items-center gap-2.5">
          {visible.map((tech) => (
            <div
              key={tech}
              title={tech}
              className="inline-flex items-center justify-center p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-blue-500/30 transition-colors"
            >
              <TechIcon tech={getTechIcon(tech) ?? tech} size={iconSize} />
            </div>
          ))}
          {hiddenCount > 0 && (
            <span
              className="px-2 py-1 text-xs text-gray-400 tabular-nums"
              title={normalized.slice(limit).join(", ")}
            >
              +{hiddenCount}
            </span>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {visible.map((tech) => {
            const resolved = getTechIcon(tech);
            return (
              <div
                key={tech}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-sm bg-gray-800/60 text-gray-200 border border-gray-700/70 rounded-lg hover:border-blue-500/40 transition-colors"
              >
                <TechIcon tech={resolved ?? tech} size={iconSize} />
                <span>{resolved?.name ?? tech}</span>
              </div>
            );
          })}
          {hiddenCount > 0 && (
            <span
              className="inline-flex items-center px-2.5 py-1.5 text-xs text-gray-400 bg-gray-800/40 border border-gray-800 rounded-lg tabular-nums"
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

"use client";

import { useMemo } from "react";
import { FiCode } from "react-icons/fi";

import { TechIcon } from "./TechIcon";
import { getTechIcon, normalizeTechnolgiesList } from "@/constants/technologies";

export interface CardTechStackListProps {
  techStack: readonly string[] | string | null | undefined;
  maxVisible?: number;
  size?: number;
  /** Показывать текстовые названия рядом с иконками */
  showLabels?: boolean;
  /** Фиксированная высота в 1 строку для выравнивания карточек */
  singleLine?: boolean;
  /** Текст пустого состояния (null — ничего не рендерить) */
  emptyText?: string | null;
  className?: string;
}

const CardTechStackList = ({
  techStack,
  maxVisible = 5,
  size = 20,
  showLabels = false,
  singleLine = !showLabels,
  emptyText = "Технологии не указаны",
  className = "",
}: CardTechStackListProps) => {
  const normalized = useMemo(() => normalizeTechnolgiesList(techStack), [techStack]);

  if (normalized.length === 0) {
    if (emptyText === null) return null;
    return (
      <div
        className={`${
          singleLine ? "h-5 overflow-hidden whitespace-nowrap" : "min-h-5"
        } flex items-center ${className}`}
      >
        <span className="text-xs text-gray-500 leading-5 truncate">
          {emptyText}
        </span>
      </div>
    );
  }

  const resolvedEntries = normalized.map((rawName) => ({
    rawName,
    iconItem: getTechIcon(rawName),
  }));

  if (showLabels) {
    const visible = resolvedEntries.slice(0, maxVisible);
    const hiddenCount = normalized.length - visible.length;

    return (
      <div
        className={`${
          singleLine
            ? "h-6 flex items-center gap-1.5 overflow-hidden whitespace-nowrap"
            : "flex flex-wrap items-center gap-1.5"
        } ${className}`}
      >
        {visible.map(({ rawName, iconItem }) => (
          <span
            key={rawName}
            title={rawName}
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-gray-800/70 border border-gray-700/60 text-xs text-gray-200 shrink-0"
          >
            <TechIcon tech={iconItem ?? rawName} size={Math.min(size, 16)} />
            <span className="truncate max-w-[120px]">
              {iconItem?.name ?? rawName}
            </span>
          </span>
        ))}
        {hiddenCount > 0 && (
          <span
            className="px-1.5 py-0.5 text-xs text-gray-400 tabular-nums shrink-0"
            title={normalized.slice(maxVisible).join(", ")}
          >
            +{hiddenCount}
          </span>
        )}
      </div>
    );
  }

  const matchedIcons = resolvedEntries.filter((entry) => Boolean(entry.iconItem));
  const visibleIcons = matchedIcons.slice(0, maxVisible);
  const hiddenCount = normalized.length - visibleIcons.length;

  // Если указаны только кастомные технологии без иконок в справочнике
  if (visibleIcons.length === 0) {
    const fallbackNames = normalized.slice(0, Math.min(2, maxVisible));
    const fallbackExtra = normalized.length - fallbackNames.length;
    return (
      <div
        className={`${
          singleLine
            ? "h-5 flex items-center gap-1.5 overflow-hidden whitespace-nowrap"
            : "flex flex-wrap items-center gap-1.5"
        } ${className}`}
      >
        <FiCode className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
        <span className="text-xs text-gray-300 truncate">
          {fallbackNames.join(", ")}
        </span>
        {fallbackExtra > 0 && (
          <span
            className="text-xs text-gray-500 leading-5 shrink-0 tabular-nums"
            title={normalized.slice(fallbackNames.length).join(", ")}
          >
            +{fallbackExtra}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`${
        singleLine
          ? "h-5 flex items-center gap-2 overflow-hidden whitespace-nowrap"
          : "flex flex-wrap items-center gap-2"
      } ${className}`}
    >
      {visibleIcons.map(({ rawName, iconItem }) => (
        <TechIcon
          key={rawName}
          tech={iconItem!}
          size={size}
          className="shrink-0"
        />
      ))}
      {hiddenCount > 0 && (
        <span
          className="text-xs text-gray-500 leading-5 shrink-0 tabular-nums"
          title={normalized.slice(visibleIcons.length).join(", ")}
        >
          +{hiddenCount}
        </span>
      )}
    </div>
  );
};


export default CardTechStackList;

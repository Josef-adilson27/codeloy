"use client";
import { normalizeTechnolgiesList } from "@/constants/technologies";
import { useMemo } from "react";

export interface TechStackTextListProps {
  techStack: readonly string[] | string | null | undefined;
  /** Способ отображения: строка через разделитель, бейджи или пилюли */
  variant?: "inline" | "badges" | "pills";
  maxVisible?: number;
  separator?: string;
  size?: "xs" | "sm";
  emptyText?: string | null;
  className?: string;
}

export const TechStackTextList = ({
  techStack,
  variant = "badges",
  maxVisible,
  separator = " · ",
  size = "xs",
  emptyText = "Технологии не указаны",
  className = "",
}: TechStackTextListProps) => {
  const normalized = useMemo(
    () => normalizeTechnolgiesList(techStack),
    [techStack],
  );

  if (normalized.length === 0) {
    if (emptyText === null) return null;
    return (
      <span
        className={`text-gray-500 ${size === "sm" ? "text-sm" : "text-xs"} ${className}`}
      >
        {emptyText}
      </span>
    );
  }

  const limit =
    typeof maxVisible === "number" && maxVisible > 0
      ? maxVisible
      : normalized.length;
  const visible = normalized.slice(0, limit);
  const hiddenCount = normalized.length - visible.length;

  if (variant === "inline") {
    return (
      <span
        className={`text-gray-300 ${size === "sm" ? "text-sm" : "text-xs"} ${className}`}
        title={hiddenCount > 0 ? normalized.join(", ") : undefined}
      >
        {visible.join(separator)}
        {hiddenCount > 0 && (
          <span className="text-gray-400 tabular-nums font-normal">
            {" "}
            +{hiddenCount}
          </span>
        )}
      </span>
    );
  }

  const chipRadius = variant === "pills" ? "rounded-full" : "rounded-md";
  const textSize =
    size === "sm" ? "text-sm px-2.5 py-1" : "text-xs px-2 py-0.5";

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {visible.map((tech) => (
        <span
          key={tech}
          className={`inline-flex items-center bg-gray-800/70 border border-gray-700/60 text-gray-200 ${chipRadius} ${textSize}`}
        >
          {tech}
        </span>
      ))}
      {hiddenCount > 0 && (
        <span
          className={`text-gray-500 tabular-nums ${size === "sm" ? "text-sm" : "text-xs"}`}
          title={normalized.slice(limit).join(", ")}
        >
          +{hiddenCount}
        </span>
      )}
    </div>
  );
};

export default TechStackTextList;

"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { FiFileText } from "react-icons/fi";
import { MarkdownContent } from "../articles/MarkdownContent";

interface ProjectAdrSectionProps {
  adrContent?: string | null;
}

export const ProjectAdrSection = ({ adrContent }: ProjectAdrSectionProps) => {
  const [expanded, setExpanded] = useState(false);

  const trimmedAdr = adrContent?.trim() ?? "";
  if (!trimmedAdr) return null;

  const isLong =
    trimmedAdr.length > 500 || trimmedAdr.split("\n").length > 12;

  return (
    <section className="card-primary p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2 border-b border-white/[0.06] pb-3">
        <FiFileText className="w-4 h-4 text-blue-400 shrink-0" />
        <h2 className="text-base sm:text-lg font-semibold text-white">
          ADR (Architecture Decision Record)
        </h2>
      </div>

      <div
        className={`relative ${
          !expanded && isLong ? "max-h-[360px] overflow-hidden" : ""
        }`}
      >
        <MarkdownContent content={trimmedAdr} />

        {!expanded && isLong && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--card-primary)] via-[var(--card-primary)]/75 to-transparent"
          />
        )}
      </div>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
        >
          <span>{expanded ? "Свернуть" : "Читать полностью"}</span>
          <FaChevronDown
            className={`w-3.5 h-3.5 transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      )}
    </section>
  );
};

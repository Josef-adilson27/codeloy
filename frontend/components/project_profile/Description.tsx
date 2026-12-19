"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";


import { MarkdownContent } from "../articles/MarkdownContent";
import { PageTechStackList } from "../ui/techStackLists/PageTechStackList";

interface ProjectDescriptionProps {
  description?: string | null;
  markdownContent?: string | null;
  techStack?: string[];
}

export const ProjectDescription = ({
  description,
  markdownContent,
  techStack = [],
}: ProjectDescriptionProps) => {
  const [expanded, setExpanded] = useState(false);

  const trimmedDescription = description?.trim() ?? "";
  const trimmedMarkdown = markdownContent?.trim() ?? "";
  const hasSeparateMarkdown =
    Boolean(trimmedMarkdown) && trimmedMarkdown !== trimmedDescription;
  const displayMarkdown = trimmedMarkdown || trimmedDescription;
  const isLong =
    displayMarkdown.length > 500 || displayMarkdown.split("\n").length > 10;

  return (
    <section className="card-primary p-5 sm:p-6 space-y-5">
      <div className="space-y-3">
        <h2 className="text-base sm:text-lg font-semibold text-white">
          О проекте
        </h2>

        {hasSeparateMarkdown && trimmedDescription && (
          <p className="text-sm sm:text-[15px] text-gray-300 leading-relaxed whitespace-pre-line break-words">
            {trimmedDescription}
          </p>
        )}

        {displayMarkdown ? (
          <>
            <div
              className={`relative ${
                !expanded && isLong ? "max-h-[340px] overflow-hidden" : ""
              } ${hasSeparateMarkdown && trimmedDescription ? "pt-3 border-t border-white/[0.06]" : ""}`}
            >
              <MarkdownContent content={displayMarkdown} />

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
          </>
        ) : (
          <p className="text-sm text-gray-500">
            Описание проекта пока не добавлено.
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-gray-800/80 space-y-3">
        <h3 className="text-xs font-medium uppercase tracking-wider text-gray-500">
          Технологический стек
        </h3>
        <PageTechStackList iconSize={32} techStack={techStack} />
      </div>
    </section>
  );
};
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaRegLightbulb } from "react-icons/fa6";
import {
  FiEdit2,
  FiExternalLink,
  FiGithub,
  FiMessageSquare,
} from "react-icons/fi";
import type { IdeaProject } from "@/api/ideas/types";
import { StarRating } from "@/components/ideas/StarRating";
import { safeHttpHref } from "@/components/accounts/shared/utils";
import { formatDate } from "@/helpers/helpers";
import { useModal } from "@/contexts/ModalContext";

interface IdeaProjectCardProps {
  project: IdeaProject;
  canManage?: boolean;
  onRate?: (projectId: string, rating: number) => void;
  onClearRating?: (projectId: string) => void;
  isRatingPending?: boolean;
}

export const IdeaProjectCard = ({
  project,
  canManage = false,
  onRate,
  onClearRating,
  isRatingPending = false,
}: IdeaProjectCardProps) => {
  const { openModal } = useModal();

  const openDetails = () => {
    openModal("ideaDetailModal", { idea: project });
  };

  const openEditModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    openModal("ideaFormModal", {
      editingIdea: project,
    });
  };

  const githubHref = safeHttpHref(project.githubUrl);
  const liveHref = safeHttpHref(project.liveUrl);

  return (
    <article
      onClick={openDetails}
      className="group bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500/40 hover:bg-gray-800/40 transition-colors cursor-pointer flex flex-col"
    >
      {/* Content */}
      <div className="flex-1 p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 tabular-nums flex-wrap">
              <span>{formatDate(project.createdAt)}</span>
              {project.category && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-blue-300">{project.category}</span>
                </>
              )}
            </div>
            <h3 className="text-base font-semibold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
              {project.title}
            </h3>
          </div>

          {canManage && (
            <button
              type="button"
              onClick={openEditModal}
              aria-label="Редактировать идею"
              title="Редактировать"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.06] transition shrink-0 cursor-pointer"
            >
              <FiEdit2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed wrap-break-word">
          {project.description}
        </p>

        {project.techStack.length > 0 && (
          <p className="text-xs text-gray-400 truncate">
            {project.techStack.slice(0, 4).join(" · ")}
            {project.techStack.length > 4
              ? ` · +${project.techStack.length - 4}`
              : ""}
          </p>
        )}

        {(githubHref || liveHref) && (
          <div className="flex items-center gap-2 pt-0.5">
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 text-xs font-medium text-gray-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 rounded-lg transition whitespace-nowrap"
              >
                <FiGithub className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 text-xs font-medium text-blue-300 hover:text-blue-200 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 rounded-lg transition whitespace-nowrap"
              >
                <FiExternalLink className="w-3.5 h-3.5" />
                <span>Демо</span>
              </a>
            )}
          </div>
        )}

        {/* Interactive Rating */}
        <div
          className="pt-2 border-t border-white/[0.07]"
          onClick={(e) => e.stopPropagation()}
        >
          <StarRating
            averageRating={project.averageRating}
            ratingsCount={project.ratingsCount}
            myRating={project.myRating}
            disabled={isRatingPending}
            onRate={(rating) => onRate?.(project.id, rating)}
            onClear={
              onClearRating ? () => onClearRating(project.id) : undefined
            }
          />
        </div>

        {/* Footer: Author & Comments */}
        <div className="flex items-center justify-between gap-2 mt-auto pt-2.5 border-t border-white/[0.07]">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
              {project.author?.avatar ? (
                <Image
                  src={project.author.avatar}
                  alt={project.author.name || "Автор"}
                  width={28}
                  height={28}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              ) : (
                <span className="text-[11px] font-semibold text-gray-300">
                  {(project.author?.name?.[0] || "U").toUpperCase()}
                </span>
              )}
            </div>
            <span className="text-xs text-gray-300 truncate">
              {project.author?.name || "Участник"}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-400 tabular-nums shrink-0">
            <FiMessageSquare className="w-3.5 h-3.5 text-gray-500" />
            <span>{project.commentsCount}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

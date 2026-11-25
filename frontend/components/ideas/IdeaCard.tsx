"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FiEdit2,
  FiExternalLink,
  FiGithub,
  FiTrash2,
} from "react-icons/fi";
import {
  useDeleteIdea,
  useRateIdea,
  useRemoveIdeaRating,
} from "@/api/ideas/ideas.hooks";
import type { IdeaProject } from "@/api/ideas/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { IdeaComments } from "./IdeaComments";
import { StarRating } from "./StarRating";

interface IdeaCardProps {
  idea: IdeaProject;
  onEdit: (idea: IdeaProject) => void;
}

const formatDate = (iso: string) => {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
};

export const IdeaCard = ({ idea, onEdit }: IdeaCardProps) => {
  const { user } = useAppUserData();
  const rateIdea = useRateIdea();
  const removeRating = useRemoveIdeaRating();
  const deleteIdea = useDeleteIdea();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [imageError, setImageError] = useState(false);

  const canManage = user?.id === idea.authorId || user?.role === "ADMIN";
  const isLongDesc = idea.description.length > 260;

  return (
    <article className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] hover:border-white/15 transition-colors p-5 flex flex-col gap-4">
      {/* Optional Cover Image */}
      {idea.imageUrl && !imageError && (
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-black/30 border border-white/[0.06]">
          <img
            src={idea.imageUrl}
            alt={idea.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Author & Owner Controls */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
            {idea.author?.avatar ? (
              <Image
                src={idea.author.avatar}
                alt={idea.author.name || "Автор"}
                width={36}
                height={36}
                className="w-full h-full object-cover"
                unoptimized
              />
            ) : (
              <span className="text-xs font-semibold text-gray-300">
                {(idea.author?.name?.[0] || "U").toUpperCase()}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {idea.author?.name || "Участник"}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 flex-wrap tabular-nums">
              <span>{formatDate(idea.createdAt)}</span>
              {idea.category && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-blue-300">{idea.category}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {canManage && (
          <div className="flex items-center gap-1.5 shrink-0">
            {confirmDelete ? (
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  disabled={deleteIdea.isPending}
                  onClick={() => deleteIdea.mutate(idea.id)}
                  className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer"
                >
                  {deleteIdea.isPending ? "..." : "Удалить"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-2 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                >
                  Отмена
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onEdit(idea)}
                  aria-label="Редактировать проект"
                  title="Редактировать"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                >
                  <FiEdit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  aria-label="Удалить проект"
                  title="Удалить"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Title & Description */}
      <div className="space-y-2 flex-1">
        <h3 className="text-lg font-semibold text-white leading-snug">
          {idea.title}
        </h3>
        <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
          {isLongDesc && !expandedDesc
            ? `${idea.description.slice(0, 260)}...`
            : idea.description}
        </p>
        {isLongDesc && (
          <button
            type="button"
            onClick={() => setExpandedDesc((prev) => !prev)}
            className="text-xs font-medium text-blue-400 hover:text-blue-300 transition cursor-pointer"
          >
            {expandedDesc ? "Свернуть" : "Читать полностью"}
          </button>
        )}
      </div>

      {/* Tech Stack */}
      {idea.techStack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {idea.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Optional Links */}
      {(idea.githubUrl || idea.liveUrl) && (
        <div className="flex flex-wrap items-center gap-2.5">
          {idea.githubUrl && (
            <a
              href={idea.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition"
            >
              <FiGithub className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}
          {idea.liveUrl && (
            <a
              href={idea.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 text-xs font-medium text-blue-300 transition"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      )}

      {/* Star Rating */}
      <div className="border-t border-white/[0.08] pt-3">
        <StarRating
          averageRating={idea.averageRating}
          ratingsCount={idea.ratingsCount}
          myRating={idea.myRating}
          disabled={rateIdea.isPending || removeRating.isPending}
          onRate={(value) => rateIdea.mutate({ id: idea.id, value })}
          onClear={() => removeRating.mutate(idea.id)}
        />
      </div>

      {/* Comments using existing components/ui/comments */}
      <IdeaComments ideaId={idea.id} commentsCount={idea.commentsCount} />
    </article>
  );
};

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiEdit2,
  FiExternalLink,
  FiGithub,
  FiMessageSquare,
  FiTrash2,
} from "react-icons/fi";
import {
  useDeleteIdea,
  useRateProjectIdea,
  useRemoveIdeaRating,
} from "@/api/ideas/ideas.hooks";
import type { IdeaProject } from "@/api/ideas/types";
import { safeHttpHref } from "@/components/accounts/shared/utils";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate } from "@/helpers/helpers";
import { StarRating } from "./StarRating";
import CardTechStackList from "../ui/techStackLists/CardTechStackList";

interface IdeaCardProps {
  idea: IdeaProject;
  onEdit: (idea: IdeaProject) => void;
  onTechClick?: (tech: string) => void;
  selectedTechStack?: string[];
}

export const IdeaCard = ({
  idea,
  onEdit,
  onTechClick,
  selectedTechStack = [],
}: IdeaCardProps) => {
  const { user } = useAppUserData();
  const rateIdea = useRateProjectIdea();
  const removeRating = useRemoveIdeaRating();
  const deleteIdea = useDeleteIdea();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const canManage = user?.id === idea.authorId || user?.role === "ADMIN";
  const githubHref = safeHttpHref(idea.githubUrl);
  const liveHref = safeHttpHref(idea.liveUrl);
  const visibleTech = idea.techStack.slice(0, 4);
  const extraTechCount = Math.max(
    0,
    idea.techStack.length - visibleTech.length,
  );

  const authorBadge = (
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
        <p className="text-sm font-medium text-white truncate group-hover/author:text-blue-400 transition-colors leading-5">
          {idea.author?.name || "Участник"}
        </p>
        <p className="text-xs text-gray-400 tabular-nums truncate leading-4 mt-0.5">
          <span>{formatDate(idea.createdAt)}</span>
          {idea.category && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="text-blue-300">{idea.category}</span>
            </>
          )}
        </p>
      </div>
    </div>
  );

  return (
    <article className="h-full rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] hover:border-white/15 transition-colors overflow-hidden flex flex-col">
      <div className="flex-1 p-5 flex flex-col gap-3.5 min-h-0">
        <div className="flex items-center justify-between gap-3 h-10 shrink-0">
          {idea.author?.id ? (
            <Link
              href={`/profile/search/user/${idea.author.id}`}
              className="group/author min-w-0 flex-1"
            >
              {authorBadge}
            </Link>
          ) : (
            <div className="min-w-0 flex-1">{authorBadge}</div>
          )}

          {canManage && (
            <div className="flex items-center gap-1 shrink-0 h-8">
              {confirmDelete ? (
                <div className="flex items-center gap-1.5 text-xs">
                  <button
                    type="button"
                    disabled={deleteIdea.isPending}
                    onClick={() => deleteIdea.mutate(idea.id)}
                    className="h-8 px-2.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
                  >
                    {deleteIdea.isPending ? "..." : "Удалить"}
                  </button>
                  <button
                    type="button"
                    disabled={deleteIdea.isPending}
                    onClick={() => setConfirmDelete(false)}
                    className="h-8 px-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer whitespace-nowrap"
                  >
                    Отмена
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onEdit(idea)}
                    aria-label="Редактировать идею"
                    title="Редактировать"
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                  >
                    <FiEdit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    aria-label="Удалить идею"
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

        <div className="space-y-2 shrink-0">
          <Link href={`/profile/ideas/${idea.id}`} className="block group">
            <h3 className="text-[17px] font-semibold text-white group-hover:text-blue-400 leading-6 line-clamp-2 h-12 transition-colors">
              {idea.title}
            </h3>
          </Link>
          <p className="text-sm text-gray-300 leading-[1.375rem] line-clamp-3 h-[4.125rem] break-words">
            {idea.description}
          </p>
        </div>

        <CardTechStackList techStack={idea.techStack} />

        <div className="flex items-center justify-between gap-2 h-8 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition whitespace-nowrap"
              >
                <FiGithub className="w-3.5 h-3.5 shrink-0" />
                <span>GitHub</span>
              </a>
            )}
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 text-xs font-medium text-blue-300 transition whitespace-nowrap"
              >
                <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                <span>Demo</span>
              </a>
            )}
            {!githubHref && !liveHref && (
              <span className="text-xs text-gray-500 truncate">
                Ссылки не добавлены
              </span>
            )}
          </div>

          <Link
            href={`/profile/ideas/${idea.id}`}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Подробнее</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="border-t border-white/[0.08] pt-3 shrink-0">
          <StarRating
            averageRating={idea.averageRating}
            ratingsCount={idea.ratingsCount}
            myRating={idea.myRating}
            disabled={rateIdea.isPending || removeRating.isPending}
            onRate={(value) => rateIdea.mutate({ id: idea.id, value })}
            onClear={() => removeRating.mutate(idea.id)}
          />
        </div>

        <div className="mt-auto border-t border-white/[0.08] pt-3 shrink-0">
          <Link
            href={`/profile/ideas/${idea.id}#comments`}
            className="group/comments flex w-full items-center justify-between h-6 text-xs text-gray-400 hover:text-gray-200 transition"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <FiMessageSquare className="w-4 h-4 text-gray-500 group-hover/comments:text-blue-400 transition-colors" />
              <span>Комментарии</span>
              <span className="tabular-nums text-gray-400">
                · {idea.commentsCount}
              </span>
            </span>
            <span className="text-gray-500 group-hover/comments:text-blue-300 transition-colors">
              Обсудить
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
};

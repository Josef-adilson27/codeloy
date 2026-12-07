"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaRegLightbulb } from "react-icons/fa6";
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

interface IdeaCardProps {
  idea: IdeaProject;
  onEdit: (idea: IdeaProject) => void;
  onOpen?: (idea: IdeaProject) => void;
  onTechClick?: (tech: string) => void;
  selectedTechStack?: string[];
}

export const IdeaCard = ({
  idea,
  onEdit,
  onOpen,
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
      {/* Card Body */}
      <div className="flex-1 p-5 flex flex-col gap-3.5 min-h-0">
        {/* Author & Owner Controls (Fixed height row) */}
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

        {/* Fixed 2-line Title + 3-line Description */}
        <div className="space-y-2 shrink-0">
          {onOpen ? (
            <button
              type="button"
              onClick={() => onOpen(idea)}
              className="w-full text-left text-[17px] font-semibold text-white hover:text-blue-400 leading-6 line-clamp-2 h-12 transition-colors cursor-pointer"
            >
              {idea.title}
            </button>
          ) : (
            <h3 className="text-[17px] font-semibold text-white leading-6 line-clamp-2 h-12">
              {idea.title}
            </h3>
          )}
          <p className="text-sm text-gray-300 leading-[1.375rem] line-clamp-3 h-[4.125rem] break-words">
            {idea.description}
          </p>
        </div>

        {/* Fixed Single-Line Tech Stack Strip */}
        <div className="flex items-center gap-1.5 h-7 overflow-hidden shrink-0">
          {visibleTech.length > 0 ? (
            <>
              {visibleTech.map((tech) => {
                const isSelected = selectedTechStack.includes(tech);
                return onTechClick ? (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => onTechClick(tech)}
                    aria-pressed={isSelected}
                    title={
                      isSelected
                        ? `Убрать фильтр «${tech}»`
                        : `Фильтровать по «${tech}»`
                    }
                    className={`h-6 px-2 rounded-md text-xs border transition whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                        : "bg-white/[0.04] border-white/[0.08] text-gray-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {tech}
                  </button>
                ) : (
                  <span
                    key={tech}
                    className="h-6 px-2 inline-flex items-center rounded-md text-xs bg-white/[0.04] border border-white/[0.08] text-gray-300 whitespace-nowrap shrink-0"
                  >
                    {tech}
                  </span>
                );
              })}
              {extraTechCount > 0 && (
                <span className="text-xs text-gray-500 tabular-nums whitespace-nowrap shrink-0 pl-0.5">
                  +{extraTechCount}
                </span>
              )}
            </>
          ) : (
            <span className="text-xs text-gray-500">Стек не указан</span>
          )}
        </div>

        {/* Fixed Links + Details Row */}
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

          {onOpen && (
            <Link href={`/profile/ideas/${idea.id}`}>
            
            <button
              type="button"
             
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Подробнее</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </button>
            </Link>
          )}
        </div>

        {/* Fixed-Height Star Rating Row */}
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

        {/* Fixed-Height Comments Trigger Footer (pinned to bottom) */}
        <div className="mt-auto border-t border-white/[0.08] pt-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpen?.(idea)}
            disabled={!onOpen}
            className={`group/comments flex w-full items-center justify-between h-6 text-xs text-gray-400 transition ${
              onOpen ? "hover:text-gray-200 cursor-pointer" : "cursor-default"
            }`}
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <FiMessageSquare className="w-4 h-4 text-gray-500 group-hover/comments:text-blue-400 transition-colors" />
              <span>Комментарии</span>
              <span className="tabular-nums text-gray-400">
                · {idea.commentsCount}
              </span>
            </span>
            {onOpen && (
              <span className="text-gray-500 group-hover/comments:text-blue-300 transition-colors">
                Обсудить
              </span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

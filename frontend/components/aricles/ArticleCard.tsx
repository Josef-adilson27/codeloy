"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiBookOpen,
  FiEdit2,
  FiEye,
  FiHeart,
  FiMessageSquare,
  FiTrash2,
} from "react-icons/fi";
import {
  useDeleteArticle,
  useToggleArticleLike,
} from "@/api/articles/articles.hooks";
import type { Article } from "@/api/articles/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import { formatDate } from "@/helpers/helpers";

interface ArticleCardProps {
  article: Article;
  onEdit?: (article: Article) => void;
  onTagClick?: (tag: string) => void;
  selectedTags?: string[];
}

export const ArticleCard = ({
  article,
  onEdit,
  onTagClick,
  selectedTags = [],
}: ArticleCardProps) => {
  const { user } = useAppUserData();
  const toggleLike = useToggleArticleLike();
  const deleteArticle = useDeleteArticle();

  const [confirmDelete, setConfirmDelete] = useState(false);

  const canManage = user?.id === article.authorId || user?.role === "ADMIN";

  const visibleTags = article.tags.slice(0, 4);
  const extraTagsCount = Math.max(0, article.tags.length - visibleTags.length);

  const authorBadge = (
    <div className="flex items-center gap-3 min-w-0">
      <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
        {article.author?.avatar ? (
          <Image
            src={article.author.avatar}
            alt={article.author.name || "Автор"}
            width={36}
            height={36}
            className="w-full h-full object-cover"
            unoptimized
          />
        ) : (
          <span className="text-xs font-semibold text-gray-300">
            {(article.author?.name?.[0] || "U").toUpperCase()}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-white truncate group-hover/author:text-blue-400 transition-colors leading-5">
          {article.author?.name || "Участник"}
        </p>
        <p className="text-xs text-gray-400 tabular-nums truncate leading-4 mt-0.5">
          <span>{formatDate(article.createdAt)}</span>
          <span aria-hidden="true"> · </span>
          <span>{article.readTimeMinutes} мин</span>
          {article.category && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="text-blue-300">{article.category}</span>
            </>
          )}
          {!article.isPublished && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="text-amber-400 font-medium">Черновик</span>
            </>
          )}
        </p>
      </div>
    </div>
  );

  return (
    <article className="h-full rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] hover:border-white/15 transition-colors overflow-hidden flex flex-col">


      <div className="flex-1 p-5 flex flex-col gap-3.5 min-h-0">
        {/* Author & Owner Controls (Fixed height row) */}
        <div className="flex items-center justify-between gap-3 h-10 shrink-0">
          {article.author?.id ? (
            <Link
              href={`/profile/search/user/${article.author.id}`}
              className="group/author min-w-0 flex-1"
            >
              {authorBadge}
            </Link>
          ) : (
            <div className="min-w-0 flex-1">{authorBadge}</div>
          )}

          {canManage && onEdit && (
            <div className="flex items-center gap-1 shrink-0 h-8">
              {confirmDelete ? (
                <div className="flex items-center gap-1.5 text-xs">
                  <button
                    type="button"
                    disabled={deleteArticle.isPending}
                    onClick={() => deleteArticle.mutate(article.id)}
                    className="h-8 px-2.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
                  >
                    {deleteArticle.isPending ? "..." : "Удалить"}
                  </button>
                  <button
                    type="button"
                    disabled={deleteArticle.isPending}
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
                    onClick={() => onEdit(article)}
                    aria-label="Редактировать статью"
                    title="Редактировать"
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                  >
                    <FiEdit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    aria-label="Удалить статью"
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
          <Link href={`/profile/articles/${article.id}`} className="block group">
            <h3 className="text-[17px] font-semibold text-white group-hover:text-blue-400 transition-colors leading-6 line-clamp-2 h-12">
              {article.title}
            </h3>
          </Link>
      <p className="text-sm text-gray-300 leading-[1.375rem] line-clamp-3 h-[4.125rem] break-words">
            {article.description}
          </p>
        </div>


        <div className="flex items-center gap-1.5 h-7 overflow-hidden shrink-0">
          {visibleTags.length > 0 ? (
            <>
              {visibleTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return onTagClick ? (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onTagClick(tag)}
                    aria-pressed={isSelected}
                    title={
                      isSelected
                        ? `Убрать фильтр «${tag}»`
                        : `Фильтровать по «${tag}»`
                    }
                    className={`h-6 px-2 rounded-md text-xs border transition whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                        : "bg-white/[0.04] border-white/[0.08] text-gray-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    #{tag}
                  </button>
                ) : (
                  <span
                    key={tag}
                    className="h-6 px-2 inline-flex items-center rounded-md text-xs bg-white/[0.04] border border-white/[0.08] text-gray-300 whitespace-nowrap shrink-0"
                  >
                    #{tag}
                  </span>
                );
              })}
              {extraTagsCount > 0 && (
                <span className="text-xs text-gray-500 tabular-nums whitespace-nowrap shrink-0 pl-0.5">
                  +{extraTagsCount}
                </span>
              )}
            </>
          ) : (
            <span className="text-xs text-gray-500">Теги не указаны</span>
          )}
        </div>


        <div className="mt-auto border-t border-white/[0.08] pt-3 flex items-center justify-between gap-2 h-11 shrink-0">
          <div className="flex items-center gap-3 text-xs text-gray-400 tabular-nums min-w-0">
            <button
              type="button"
              disabled={toggleLike.isPending}
              onClick={() => toggleLike.mutate(article.id)}
              aria-label={article.isLiked ? "Убрать лайк" : "Поставить лайк"}
              aria-pressed={article.isLiked}
              className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border transition cursor-pointer whitespace-nowrap shrink-0 ${
                article.isLiked
                  ? "bg-rose-500/15 border-rose-500/30 text-rose-300"
                  : "bg-white/[0.03] border-white/[0.08] text-gray-300 hover:bg-white/[0.06]"
              }`}
            >
              <FiHeart
                className={`w-3.5 h-3.5 ${article.isLiked ? "fill-current" : ""}`}
              />
              <span>{article.likesCount}</span>
            </button>

            <span
              className="inline-flex items-center gap-1.5 text-gray-400 whitespace-nowrap shrink-0"
              title="Просмотры"
            >
              <FiEye className="w-3.5 h-3.5" />
              <span>{article.viewsCount}</span>
            </span>

            <Link
              href={`/profile/articles/${article.id}#comments`}
              className="inline-flex items-center gap-1.5 text-gray-400 hover:text-gray-200 transition whitespace-nowrap shrink-0"
              title="Перейти к комментариям"
            >
              <FiMessageSquare className="w-3.5 h-3.5" />
              <span>{article.commentsCount}</span>
            </Link>
          </div>

          <Link
            href={`/profile/articles/${article.id}`}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition whitespace-nowrap shrink-0"
          >
            <span>Читать</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};

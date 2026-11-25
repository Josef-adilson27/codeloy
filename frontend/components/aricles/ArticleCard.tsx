"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiEdit2,
  FiEye,
  FiHeart,
  FiTrash2,
} from "react-icons/fi";
import {
  useDeleteArticle,
  useToggleArticleLike,
} from "@/api/articles/articles.hooks";
import type { Article } from "@/api/articles/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { ArticleComments } from "./ArticleComments";
import { formatArticleDate, stripMarkdownPreview } from "./constants";

interface ArticleCardProps {
  article: Article;
  onEdit: (article: Article) => void;
  onTagClick?: (tag: string) => void;
}

export const ArticleCard = ({
  article,
  onEdit,
  onTagClick,
}: ArticleCardProps) => {
  const { user } = useAppUserData();
  const toggleLike = useToggleArticleLike();
  const deleteArticle = useDeleteArticle();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imageError, setImageError] = useState(false);

  const canManage = user?.id === article.authorId || user?.role === "ADMIN";
  const previewText =
    article.summary?.trim() || stripMarkdownPreview(article.content, 220);

  return (
    <article className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] hover:border-white/15 transition-colors p-5 flex flex-col gap-4">
      {/* Optional Cover */}
      {article.coverUrl && !imageError && (
        <Link
          href={`/profile/articles/${article.id}`}
          className="relative block w-full aspect-[16/9] rounded-xl overflow-hidden bg-black/30 border border-white/[0.06]"
        >
          <img
            src={article.coverUrl}
            alt={article.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        </Link>
      )}

      {/* Author & Owner Controls */}
      <div className="flex items-start justify-between gap-3">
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
            <p className="text-sm font-medium text-white truncate">
              {article.author?.name || "Участник"}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 flex-wrap tabular-nums">
              <span>{formatArticleDate(article.createdAt)}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTimeMinutes} мин чтения</span>
              {article.category && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-blue-300">{article.category}</span>
                </>
              )}
              {!article.isPublished && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-400 font-medium">Черновик</span>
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
                  disabled={deleteArticle.isPending}
                  onClick={() => deleteArticle.mutate(article.id)}
                  className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer"
                >
                  {deleteArticle.isPending ? "..." : "Удалить"}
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

      {/* Headline & Preview */}
      <div className="space-y-2 flex-1">
        <Link
          href={`/profile/articles/${article.id}`}
          className="block group"
        >
          <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors leading-snug">
            {article.title}
          </h3>
        </Link>
        {previewText && (
          <p className="text-sm text-gray-300 leading-relaxed line-clamp-3">
            {previewText}
          </p>
        )}
      </div>

      {/* Clickable Tags (unboxed editorial text) */}
      {article.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {article.tags.map((tag) =>
            onTagClick ? (
              <button
                key={tag}
                type="button"
                onClick={() => onTagClick(tag)}
                className="text-xs text-gray-400 hover:text-blue-300 transition cursor-pointer"
              >
                #{tag}
              </button>
            ) : (
              <span key={tag} className="text-xs text-gray-400">
                #{tag}
              </span>
            ),
          )}
        </div>
      )}

      {/* Engagement & Read More Row */}
      <div className="border-t border-white/[0.08] pt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs text-gray-400 tabular-nums">
          <button
            type="button"
            disabled={toggleLike.isPending}
            onClick={() => toggleLike.mutate(article.id)}
            aria-label={article.isLiked ? "Убрать лайк" : "Поставить лайк"}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${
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

          <span className="inline-flex items-center gap-1.5 text-gray-400">
            <FiEye className="w-3.5 h-3.5" />
            <span>{article.viewsCount}</span>
          </span>
        </div>

        <Link
          href={`/profile/articles/${article.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition whitespace-nowrap shrink-0"
        >
          <span>Читать статью</span>
          <FiArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Inline expandable comments using existing components/ui/comments */}
      <ArticleComments
        articleId={article.id}
        commentsCount={article.commentsCount}
      />
    </article>
  );
};

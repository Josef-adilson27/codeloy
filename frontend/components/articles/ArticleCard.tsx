"use client";

import Link from "next/link";
import { FiEye, FiHeart, FiMessageSquare } from "react-icons/fi";
import {
  useDeleteArticle,
  useToggleArticleLike,
} from "@/api/articles/articles.hooks";
import type { Article } from "@/api/articles/types";
import {
  EntityCard,
  EntityCardDetailsButton,
} from "@/components/common/EntityCard";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate } from "@/helpers/helpers";
import CardTagsList from "../ui/tagLists/CardTagsList";
import { stripMarkdownPreview } from "./constants";

interface ArticleCardProps {
  article: Article;
  onEdit?: (article: Article) => void;
  onTagClick?: (tag: string) => void;
  selectedTags?: string[];
}

export const ArticleCard = ({ article, onEdit }: ArticleCardProps) => {
  const { user } = useAppUserData();
  const toggleLike = useToggleArticleLike();
  const deleteArticle = useDeleteArticle();

  const canManage = user?.id === article.authorId || user?.role === "ADMIN";

  return (
    <EntityCard
      author={{
        id: article.author?.id,
        name: article.author?.name,
        avatar: article.author?.avatar,
        metaItems: [
          formatDate(article.createdAt),
          `${article.readTimeMinutes} мин`,
          article.category ? (
            <span className="text-blue-300">{article.category}</span>
          ) : null,
          !article.isPublished ? (
            <span className="text-amber-400 font-medium">Черновик</span>
          ) : null,
        ],
      }}
      ownerActions={{
        canManage: Boolean(canManage && onEdit),
        onEdit: onEdit ? () => onEdit(article) : undefined,
        editAriaLabel: "Редактировать статью",
        onDelete: () => deleteArticle.mutate(article.id),
        deleteAriaLabel: "Удалить статью",
        isDeleting: deleteArticle.isPending,
      }}
      title={article.title}
      titleHref={`/profile/articles/${article.id}`}
      description={
        article.description ||
        stripMarkdownPreview(article.markdownContent || article.content || "")
      }
      middleSlot={<CardTagsList tags={article.tags} />}
      footer={
        <div className="flex items-center justify-between gap-2 h-8">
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

          <EntityCardDetailsButton
            href={`/profile/articles/${article.id}`}
            label="Читать"
          />
        </div>
      }
    />
  );
};

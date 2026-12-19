"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiEdit2,
  FiEye,
  FiHeart,
  FiMessageSquare,
  FiTrash2,
} from "react-icons/fi";
import { useDeleteArticle } from "@/api/articles/articles.hooks";
import type { Article } from "@/api/articles/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate } from "@/helpers/helpers";
import { UserAvatar } from "@/components/ui/UserAvatar";
import CardTagsList from "@/components/ui/tagLists/CardTagsList";
import {
  ProfileEntityCard,
  type ProfileEntityCardField,
} from "../layout/ProfileEntityCard";

interface ArticleCardProps {
  article: Article;
  onEdit?: (article: Article) => void;
  onTagClick?: (tag: string) => void;
  selectedTags?: string[];
  extraFields?: ProfileEntityCardField[];
}

export const ArticleCard = ({
  article,
  onEdit,
  extraFields = [],
}: ArticleCardProps) => {
  const { user } = useAppUserData();
  const deleteArticle = useDeleteArticle();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const canManage = user?.id === article.authorId || user?.role === "ADMIN";

  const metaItems = [
    formatDate(article.createdAt),
    `${article.readTimeMinutes} мин`,
    article.category ? (
      <span className="text-blue-300">{article.category}</span>
    ) : null,
    !article.isPublished ? (
      <span className="text-amber-400 font-medium">Черновик</span>
    ) : null,
  ];

  const headerAction =
    canManage && onEdit ? (
      <div className="flex items-center gap-1 h-8">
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
    ) : undefined;

  const authorContent = (
    <div className="flex items-center gap-2 min-w-0">
      <UserAvatar
        src={article.author?.avatar}
        name={article.author?.name}
        alt={article.author?.name || "Автор"}
        size={28}
        className="w-7 h-7 border border-white/10"
      />
      <span className="text-xs text-gray-300 truncate group-hover/author:text-blue-400 transition-colors">
        {article.author?.name || "Участник"}
      </span>
    </div>
  );

  const footerStart = article.author?.id ? (
    <Link
      href={`/profile/search/user/${article.author.id}`}
      className="group/author inline-flex min-w-0"
    >
      {authorContent}
    </Link>
  ) : (
    authorContent
  );

  const footerFields: ProfileEntityCardField[] = [
    {
      id: "likes",
      icon: (
        <FiHeart
          className={`w-3.5 h-3.5 ${
            article.isLiked ? "text-rose-400 fill-current" : ""
          }`}
        />
      ),
      value: article.likesCount,
      title: "Лайки",
    },
    {
      id: "views",
      icon: <FiEye className="w-3.5 h-3.5" />,
      value: article.viewsCount,
      title: "Просмотры",
    },
    {
      id: "comments",
      icon: <FiMessageSquare className="w-3.5 h-3.5" />,
      value: article.commentsCount,
      title: "Комментарии",
    },
    ...extraFields,
  ];

  return (
    <ProfileEntityCard
      href={`/profile/articles/${article.id}`}
      metaItems={metaItems}
      title={article.title}
       subtitle={article.description}
      headerAction={headerAction}
      middleSlot={
        article.tags && article.tags.length > 0 ? (
          <CardTagsList tags={article.tags} emptyText={null} className="mt-0" />
        ) : undefined
      }
      footerStart={footerStart}
      footerFields={footerFields}
    />
  );
};

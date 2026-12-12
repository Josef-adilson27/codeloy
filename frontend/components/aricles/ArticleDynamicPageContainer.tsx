"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiEdit2, FiEye, FiHeart, FiTrash2 } from "react-icons/fi";
import {
  useDeleteArticle,
  useGetArticleById,
  useRecordArticleView,
  useToggleArticleLike,
} from "@/api/articles/articles.hooks";
import { safeHttpHref } from "@/components/accounts/shared/utils";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate, getRoleText } from "@/helpers/helpers";
import { ArticleComments } from "./ArticleComments";
import { MarkdownContent } from "./MarkdownContent";
import SkeletonFactory from "../skeletons/SkeletonFactory";
import PageTagsList from "../ui/tagLists/PageTagsList";


interface ArticleDynamicPageContainerProps {
  articleId: string;
}

export const ArticleDynamicPageContainer = ({
  articleId,
}: ArticleDynamicPageContainerProps) => {
  const router = useRouter();
  const { user } = useAppUserData();
  const {
    data: article,
    isLoading,
    isError,
    refetch,
  } = useGetArticleById(articleId);

  const toggleLike = useToggleArticleLike();
  const deleteArticle = useDeleteArticle();
  const recordView = useRecordArticleView();
  const trackedViewIdRef = useRef<string | null>(null);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (!article || !article.isPublished) return;
    if (article.authorId === user?.id) return;
    if (trackedViewIdRef.current === article.id) return;
    trackedViewIdRef.current = article.id;
    recordView.mutate(article.id);
  }, [article, user?.id, recordView]);

  if (isLoading) {
    return <SkeletonFactory type="articles.detail" />;
  }

  if (isError || !article) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10 space-y-4">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-3">
          <p className="text-sm text-gray-300">
            Не удалось загрузить статью. Возможно, она была удалена или является
            черновиком автора.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
          >
            Повторить
          </button>
        </div>
      </div>
    );
  }

  const canManage = user?.id === article.authorId || user?.role === "ADMIN";
  const safeCoverUrl = safeHttpHref(article.coverUrl);

  const handleDelete = async () => {
    setActionError(null);
    try {
      await deleteArticle.mutateAsync(article.id);
      router.push("/profile/articles");
    } catch {
      setActionError("Не удалось удалить статью. Попробуйте ещё раз.");
    }
  };

  return (
    <div className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6">
      {actionError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
        >
          {actionError}
        </div>
      )}
      {canManage && (
        <div className="flex items-center justify-end gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            {confirmDelete ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">Удалить статью?</span>
                <button
                  type="button"
                  disabled={deleteArticle.isPending}
                  onClick={handleDelete}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer"
                >
                  {deleteArticle.isPending ? "Удаление..." : "Да, удалить"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                >
                  Отмена
                </button>
              </div>
            ) : (
              <>
                <Link
                  href={`/profile/articles/${article.id}/edit`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition cursor-pointer whitespace-nowrap"
                >
                  <FiEdit2 className="w-3.5 h-3.5" />
                  <span>Редактировать</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-medium text-rose-300 transition cursor-pointer whitespace-nowrap"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                  <span>Удалить</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Article Surface */}
      <article className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-8 space-y-6">
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400 flex-wrap tabular-nums">
            <span>{formatDate(article.createdAt)}</span>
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

          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
            {article.title}
          </h1>

          {article.description && (
            <p className="text-base text-gray-300 leading-relaxed">
              {article.description}
            </p>
          )}

          {/* Author Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-white/[0.08]">
            {article.author?.id ? (
              <Link
                href={`/profile/search/user/${article.author.id}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
                  {article.author?.avatar ? (
                    <Image
                      src={article.author.avatar}
                      alt={article.author.name || "Автор"}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  ) : (
                    <span className="text-sm font-semibold text-gray-300">
                      {(article.author?.name?.[0] || "U").toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                    {article.author?.name || "Участник"}
                  </p>
                  <p className="text-xs text-gray-400">
                    {getRoleText(article.author?.role)}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
                  {article.author?.avatar ? (
                    <Image
                      src={article.author.avatar}
                      alt={article.author.name || "Автор"}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  ) : (
                    <span className="text-sm font-semibold text-gray-300">
                      {(article.author?.name?.[0] || "U").toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {article.author?.name || "Участник"}
                  </p>
                  <p className="text-xs text-gray-400">
                    {getRoleText(article.author?.role)}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 text-xs tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-gray-400">
                <FiEye className="w-4 h-4" />
                <span>{article.viewsCount}</span>
              </span>

              <button
                type="button"
                disabled={toggleLike.isPending}
                onClick={() => toggleLike.mutate(article.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition cursor-pointer ${
                  article.isLiked
                    ? "bg-rose-500/15 border-rose-500/35 text-rose-300"
                    : "bg-white/[0.04] border-white/10 text-gray-200 hover:bg-white/[0.08]"
                }`}
              >
                <FiHeart
                  className={`w-4 h-4 ${article.isLiked ? "fill-current" : ""}`}
                />
                <span>{article.likesCount}</span>
              </button>
            </div>
          </div>
        </header>

        {safeCoverUrl && !imageError && (
          <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-black/30">
            <img
              src={safeCoverUrl}
              alt={article.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full max-h-[420px] object-cover"
            />
          </div>
        )}

        {/* Markdown Body */}
        <MarkdownContent content={article.content} />

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="pt-4 border-t border-white/[0.08]">
            <PageTagsList
              tags={article.tags}
              mode="both"
              color="gray"
              emptyText={null}
            />
          </div>
        )}

        {/* Comments Section (always expanded on detail page) */}
        <div id="comments" className="scroll-mt-6">
          <ArticleComments
            articleId={article.id}
            commentsCount={article.commentsCount}
            defaultOpen={true}
            collapsible={false}
          />
        </div>
      </article>

    </div>
  );
};

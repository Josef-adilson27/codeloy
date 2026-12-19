"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiEdit2,
  FiExternalLink,
  FiGithub,
  FiTrash2,
} from "react-icons/fi";
import {
  useDeleteIdea,
  useGetIdeaById,
  useRateProjectIdea,
  useRemoveIdeaRating,
} from "@/api/ideas/ideas.hooks";
import { safeHttpHref } from "@/components/accounts/shared/utils";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate, getRoleText } from "@/helpers/helpers";
import { pluralizeRu } from "./constants";
import { IdeaComments } from "./IdeaComments";
import { StarRating } from "./StarRating";
import { UserAvatar } from "../ui/UserAvatar";
import { PageTechStackList } from "../ui/techStackLists/PageTechStackList";
import { TechStackTextList } from "../ui/techStackLists/TechStackTextList";
import { MarkdownContent } from "../articles/MarkdownContent";

interface IdeaDynamicPageContainerProps {
  ideaId: string;
}

export const IdeaDynamicPageContainer = ({
  ideaId,
}: IdeaDynamicPageContainerProps) => {
  const router = useRouter();
  const { user } = useAppUserData();

  const { data: idea, isLoading, isError, refetch } = useGetIdeaById(ideaId);

  const rateIdea = useRateProjectIdea();
  const removeRating = useRemoveIdeaRating();
  const deleteIdea = useDeleteIdea();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  if (isLoading) {
    return <SkeletonFactory type="ideas.detail" />;
  }

  if (isError || !idea) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10 space-y-4">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить идею проекта. Возможно, она была удалена или
            ссылка устарела.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => refetch()}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer whitespace-nowrap"
            >
              Повторить
            </button>
            <Link
              href="/profile/ideas"
              className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm text-gray-200 transition whitespace-nowrap"
            >
              К списку идей
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const canManage = user?.id === idea.authorId || user?.role === "ADMIN";
  const githubHref = safeHttpHref(idea.githubUrl);
  const liveHref = safeHttpHref(idea.liveUrl);

  const authorProfileId = idea.author?.id || idea.authorId;
  const authorName = idea.author?.name || "Участник";
  const authorRoleLabel = getRoleText(idea.author?.role);
  const createdLabel = formatDate(idea.createdAt);
  const updatedLabel = formatDate(idea.updatedAt);
  const trimmedDescription = idea.description?.trim() ?? "";
  const trimmedMarkdown = idea.markdownContent?.trim() ?? "";
  const hasSeparateMarkdown =
    Boolean(trimmedMarkdown) && trimmedMarkdown !== trimmedDescription;

  const handleDelete = async () => {
    setActionError(null);
    try {
      await deleteIdea.mutateAsync(idea.id);
      router.push("/profile/ideas");
    } catch {
      setActionError("Не удалось удалить идею. Попробуйте ещё раз.");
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
      {/* Top Navigation & Owner Controls */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Link
          href="/profile/ideas"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition whitespace-nowrap shrink-0"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Все идеи</span>
        </Link>

        {canManage && (
          <div className="flex items-center gap-2 shrink-0">
            {confirmDelete ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">Удалить идею?</span>
                <button
                  type="button"
                  disabled={deleteIdea.isPending}
                  onClick={handleDelete}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
                >
                  {deleteIdea.isPending ? "Удаление..." : "Да, удалить"}
                </button>
                <button
                  type="button"
                  disabled={deleteIdea.isPending}
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer whitespace-nowrap"
                >
                  Отмена
                </button>
              </div>
            ) : (
              <>
                <Link
                  href={`/profile/ideas/${idea.id}/edit`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition whitespace-nowrap"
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
        )}
      </div>

      {/* Main Idea Surface */}
      <article className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-8 space-y-6">
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400 flex-wrap tabular-nums">
            <span>{createdLabel}</span>
            <span aria-hidden="true">·</span>
            <span>обновлено {updatedLabel}</span>
            <span aria-hidden="true">·</span>
            <span className={idea.category ? "text-blue-300" : "text-gray-500"}>
              {idea.category || "Без категории"}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href="#comments"
              className="hover:text-gray-200 transition-colors"
            >
              {idea.commentsCount}{" "}
              {pluralizeRu(idea.commentsCount, [
                "комментарий",
                "комментария",
                "комментариев",
              ])}
            </a>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance] break-words">
            {idea.title}
          </h1>

          {/* Author & Project Links Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-white/[0.08]">
            {authorProfileId ? (
              <Link
                href={`/profile/search/user/${authorProfileId}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <UserAvatar
                  src={idea.author?.avatar}
                  name={authorName}
                  size={40}
                  className="w-10 h-10 border border-white/10"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                    {authorName}
                  </p>
                  <p className="text-xs text-gray-400">{authorRoleLabel}</p>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  src={idea.author?.avatar}
                  name={authorName}
                  size={40}
                  className="w-10 h-10 border border-white/10"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {authorName}
                  </p>
                  <p className="text-xs text-gray-400">{authorRoleLabel}</p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition whitespace-nowrap"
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
                  className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-xs font-medium text-blue-300 transition whitespace-nowrap"
                >
                  <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>Live Demo</span>
                </a>
              )}
              {!githubHref && !liveHref && (
                <span className="text-xs text-gray-500">
                  Ссылки на проект не добавлены
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Short Description & Markdown Body */}
        <section aria-label="Описание идеи" className="space-y-4">
          {hasSeparateMarkdown ? (
            <>
              {trimmedDescription && (
                <div className="space-y-1.5">
                  <h2 className="text-xs font-medium text-gray-400">
                    Краткое описание
                  </h2>
                  <p className="text-[15px] sm:text-base text-gray-300 leading-relaxed whitespace-pre-line break-words">
                    {trimmedDescription}
                  </p>
                </div>
              )}
              <div className="pt-4 border-t border-white/[0.08] space-y-2">
                <h2 className="text-xs font-medium text-gray-400">
                  Подробное описание
                </h2>
                <MarkdownContent content={trimmedMarkdown} />
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <h2 className="text-xs font-medium text-gray-400">Описание</h2>
              <MarkdownContent content={trimmedMarkdown || trimmedDescription} />
            </div>
          )}
        </section>

        {/* All IdeaProject Fields Summary */}
        <section
          aria-label="Параметры проекта"
          className="pt-5 border-t border-white/[0.08] space-y-4"
        >
          <h2 className="text-sm font-semibold text-white">
            Информация о проекте
          </h2>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-sm">
            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Категория</dt>
              <dd className="text-gray-200">
                {idea.category || "Без категории"}
              </dd>
            </div>

            <div className="space-y-1 sm:col-span-1 lg:col-span-2">
              <dt className="text-xs text-gray-400">Стек технологий</dt>
              <dd className="text-gray-200 break-words">
                <TechStackTextList
                  techStack={idea.techStack}
                  variant="inline"
                  size="sm"
                  emptyText="Не указан"
                  className="text-gray-200"
                />
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Средний рейтинг</dt>
              <dd className="text-gray-200 tabular-nums">
                {idea.averageRating.toFixed(1)} / 5 ({idea.ratingsCount}{" "}
                {pluralizeRu(idea.ratingsCount, [
                  "оценка",
                  "оценки",
                  "оценок",
                ])}
                )
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Ваша оценка</dt>
              <dd className="text-gray-200 tabular-nums">
                {idea.myRating !== null
                  ? `${idea.myRating} из 5 ★`
                  : "Не поставлена"}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Комментарии</dt>
              <dd className="text-gray-200 tabular-nums">
                {idea.commentsCount}
              </dd>
            </div>

            <div className="space-y-1 min-w-0">
              <dt className="text-xs text-gray-400">GitHub</dt>
              <dd className="min-w-0 truncate">
                {githubHref ? (
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                    title={idea.githubUrl ?? undefined}
                  >
                    {idea.githubUrl}
                  </a>
                ) : (
                  <span className="text-gray-500">Не указан</span>
                )}
              </dd>
            </div>

            <div className="space-y-1 min-w-0">
              <dt className="text-xs text-gray-400">Live Demo</dt>
              <dd className="min-w-0 truncate">
                {liveHref ? (
                  <a
                    href={liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                    title={idea.liveUrl ?? undefined}
                  >
                    {idea.liveUrl}
                  </a>
                ) : (
                  <span className="text-gray-500">Не указан</span>
                )}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Автор</dt>
              <dd className="text-gray-200 truncate">
                {authorProfileId ? (
                  <Link
                    href={`/profile/search/user/${authorProfileId}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {authorName} · {authorRoleLabel}
                  </Link>
                ) : (
                  <span>
                    {authorName} · {authorRoleLabel}
                  </span>
                )}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Создано</dt>
              <dd className="text-gray-200 tabular-nums">{createdLabel}</dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Обновлено</dt>
              <dd className="text-gray-200 tabular-nums">{updatedLabel}</dd>
            </div>

            <div className="space-y-1 min-w-0">
              <dt className="text-xs text-gray-400">Идентификаторы</dt>
              <dd
                className="font-mono text-xs text-gray-400 truncate tabular-nums"
                title={`Идея: ${idea.id} · Автор: ${idea.authorId}`}
              >
                {idea.id} · {idea.authorId}
              </dd>
            </div>
          </dl>
        </section>

        {/* Interactive Rating */}
        <div className="pt-4 border-t border-white/[0.08]">
          <StarRating
            averageRating={idea.averageRating}
            ratingsCount={idea.ratingsCount}
            myRating={idea.myRating}
            disabled={rateIdea.isPending || removeRating.isPending}
            onRate={(value) => rateIdea.mutate({ id: idea.id, value })}
            onClear={() => removeRating.mutate(idea.id)}
          />
        </div>

        <div className="pt-4 border-t border-white/[0.08]">
          <PageTechStackList
            techStack={idea.techStack}
            title="Стек технологий"
            mode="both"
          />
        </div>

        {/* Comments Section (always expanded on detail page) */}
        <div id="comments" className="scroll-mt-6">
          <IdeaComments
            ideaId={idea.id}
            commentsCount={idea.commentsCount}
            defaultOpen={true}
            collapsible={false}
          />
        </div>
      </article>
    </div>
  );
};

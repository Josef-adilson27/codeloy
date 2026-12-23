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

import { MarkdownContent } from "@/components/articles/MarkdownContent";
import { ProjectAdrSection } from "@/components/project_profile/ProjectAdrSection";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { PageTechStackList } from "@/components/ui/techStackLists/PageTechStackList";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate, getRoleText } from "@/helpers/helpers";
import { safeHttpHref } from "../../utils";
import {
  useDeletePersonalProject,
  useGetPersonalProjectById,
} from "@/api/personalProjects/personal-projects.hooks";

interface PersonalProjectDynamicPageContainerProps {
  projectId: string;
}

export const PersonalProjectDynamicPageContainer = ({
  projectId,
}: PersonalProjectDynamicPageContainerProps) => {
  const router = useRouter();
  const { user } = useAppUserData();

  const {
    data: project,
    isLoading,
    isError,
    refetch,
  } = useGetPersonalProjectById(projectId);

  const deleteProject = useDeletePersonalProject();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  if (isLoading) {
    return <SkeletonFactory type="ideas.detail" />;
  }

  if (isError || !project) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10 space-y-4">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить личный проект. Возможно, он был удалён или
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
              href="/profile/account"
              className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm text-gray-200 transition whitespace-nowrap"
            >
              В профиль
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const ownerId = project.user?.id || project.userId;
  const isOwn = Boolean(user?.id && ownerId === user.id);
  const canManage = isOwn || user?.role === "ADMIN";
  const backHref = isOwn
    ? "/profile/account"
    : ownerId
      ? `/profile/search/user/${ownerId}`
      : "/profile/account";

  const githubHref = safeHttpHref(project.githubUrl ?? project.githubLink);
  const liveHref = safeHttpHref(project.liveUrl ?? project.liveLink);
  const authorName = project.user?.name || "Участник";

  const createdLabel = formatDate(project.createdAt);
  const updatedLabel = project.updatedAt ? formatDate(project.updatedAt) : null;
  const trimmedDescription = project.description?.trim() ?? "";
  const trimmedMarkdown = project.markdownContent?.trim() ?? "";
  const hasSeparateMarkdown =
    Boolean(trimmedMarkdown) && trimmedMarkdown !== trimmedDescription;

  const handleDelete = async () => {
    setActionError(null);
    try {
      await deleteProject.mutateAsync(project.id);
      router.push(backHref);
    } catch {
      setActionError("Не удалось удалить проект. Попробуйте ещё раз.");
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
        {canManage && (
          <div className="flex items-center gap-2 shrink-0">
            {confirmDelete ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">Удалить проект?</span>
                <button
                  type="button"
                  disabled={deleteProject.isPending}
                  onClick={handleDelete}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
                >
                  {deleteProject.isPending ? "Удаление..." : "Да, удалить"}
                </button>
                <button
                  type="button"
                  disabled={deleteProject.isPending}
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer whitespace-nowrap"
                >
                  Отмена
                </button>
              </div>
            ) : (
              <>
                <Link
                  href={`/profile/personal_projects/${project.id}/edit`}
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

      {/* Main Project Card */}
      <article className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-8 space-y-6">
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400 flex-wrap tabular-nums">
            <span>{createdLabel}</span>
            {updatedLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span>обновлено {updatedLabel}</span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance] break-words">
            {project.name}
          </h1>

          {/* Author & Links Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-white/[0.08]">
            {ownerId ? (
              <Link
                href={
                  isOwn ? "/profile/account" : `/profile/search/user/${ownerId}`
                }
                className="flex items-center gap-3 min-w-0 group"
              >
                <UserAvatar
                  src={project.user?.avatar}
                  name={authorName}
                  size={40}
                  className="w-10 h-10 border border-white/10"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                    {authorName}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  src={project.user?.avatar}
                  name={authorName}
                  size={40}
                  className="w-10 h-10 border border-white/10"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {authorName}
                  </p>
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
            </div>
          </div>
        </header>

        {/* Short Description */}
        {trimmedDescription && (
          <p className="text-base text-gray-200 leading-relaxed whitespace-pre-wrap break-words">
            {trimmedDescription}
          </p>
        )}

        {/* Tech Stack */}
        {project.techStack && project.techStack.length > 0 && (
          <div className="pt-2">
            <PageTechStackList
              techStack={project.techStack}
              title="Стек технологий"
              mode="both"
              emptyText={null}
            />
          </div>
        )}

        {/* Detailed Markdown */}
        {hasSeparateMarkdown && (
          <div className="pt-4 border-t border-white/[0.08]">
            <MarkdownContent content={trimmedMarkdown} />
          </div>
        )}
      </article>

      {/* ADR Section */}
      <ProjectAdrSection adrContent={project.adrContent} />
    </div>
  );
};

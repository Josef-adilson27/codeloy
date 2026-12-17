"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiClock,
  FiEdit2,
  FiExternalLink,
  FiMapPin,
  FiTrash2,
} from "react-icons/fi";
import { toast } from "sonner";

import {
  useDeleteExperience,
  useGetExperienceById,
} from "@/api/user/user.hooks";

import { safeHttpHref } from "@/components/accounts/shared/utils";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { PageTechStackList } from "@/components/ui/techStackLists/PageTechStackList";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate, getRoleText } from "@/helpers/helpers";
import { calculateDuration, formatPeriod } from "./utils";
import { MarkdownContent } from "@/components/articles/MarkdownContent";

interface ExperienceDynamicPageContainerProps {
  experienceId: string;
}

export const ExperienceDynamicPageContainer = ({
  experienceId,
}: ExperienceDynamicPageContainerProps) => {
  const router = useRouter();
  const { user } = useAppUserData();

  const {
    data: experience,
    isLoading,
    isError,
    refetch,
  } = useGetExperienceById(experienceId);

  const deleteExperience = useDeleteExperience();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  if (isLoading) {
    return <SkeletonFactory type="ideas.detail" />;
  }

  if (isError || !experience) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10 space-y-4">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить запись об опыте работы. Возможно, она была
            удалена или ссылка устарела.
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
              href="/profile/account?tab=experience"
              className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm text-gray-200 transition whitespace-nowrap"
            >
              К опыту работы
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const authorId = experience.user?.id || experience.userId;
  const isOwner = Boolean(user?.id && authorId && user.id === authorId);
  const canManage = isOwner || user?.role === "ADMIN";

  const backHref = isOwner
    ? "/profile/account?tab=experience"
    : authorId
      ? `/profile/search/user/${authorId}?tab=experience`
      : "/profile/account?tab=experience";

  const ownerProfileHref = isOwner
    ? "/profile/account"
    : authorId
      ? `/profile/search/user/${authorId}`
      : "/profile/account";

  const safeCompanyUrl = safeHttpHref(experience.companyUrl);
  const safeLogoUrl = safeHttpHref(experience.companyLogo);
  const showLogo = Boolean(safeLogoUrl && failedLogoUrl !== safeLogoUrl);

  const periodLabel = formatPeriod(
    experience.startDate,
    experience.endDate,
    experience.isCurrent,
  );
  const durationLabel = calculateDuration(
    experience.startDate,
    experience.isCurrent ? undefined : experience.endDate,
  );

  const authorName = experience.user?.name || user?.name || "Участник";
  const authorAvatar = experience.user?.avatar;
  const authorSubtitle =
    experience.user?.specialization ||
    getRoleText(experience.user?.role ?? "") ||
    "Разработчик";

  const updatedLabel = experience.updatedAt
    ? formatDate(experience.updatedAt)
    : null;

  const trimmedDescription = experience.description?.trim() ?? "";

  const handleDelete = async () => {
    if (!experience.id) return;
    setActionError(null);
    try {
      await deleteExperience.mutateAsync(experience.id);
      toast.success("Запись об опыте удалена");
      router.push(backHref);
    } catch {
      setActionError("Не удалось удалить запись об опыте. Попробуйте ещё раз.");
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
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition whitespace-nowrap shrink-0"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>К опыту работы</span>
        </Link>

        {canManage && experience.id && (
          <div className="flex items-center gap-2 shrink-0">
            {confirmDelete ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">Удалить запись?</span>
                <button
                  type="button"
                  disabled={deleteExperience.isPending}
                  onClick={handleDelete}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
                >
                  {deleteExperience.isPending ? "Удаление..." : "Да, удалить"}
                </button>
                <button
                  type="button"
                  disabled={deleteExperience.isPending}
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer whitespace-nowrap"
                >
                  Отмена
                </button>
              </div>
            ) : (
              <>
                <Link
                  href={`/profile/experience/${experience.id}/edit`}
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

      {/* Main Experience Surface */}
      <article className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-8 space-y-6">
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400 flex-wrap tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <FiCalendar className="w-3.5 h-3.5 text-gray-500 shrink-0" />
              <span>{periodLabel}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <FiClock className="w-3.5 h-3.5 text-gray-500 shrink-0" />
              <span>{durationLabel}</span>
            </span>
            {experience.location && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <FiMapPin className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                  <span>{experience.location}</span>
                </span>
              </>
            )}
            {experience.isCurrent && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400 font-medium">
                  Текущее место работы
                </span>
              </>
            )}
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 overflow-hidden">
              {showLogo && safeLogoUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={safeLogoUrl}
                  alt={experience.companyName}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedLogoUrl(safeLogoUrl)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <FiBriefcase className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance] break-words">
                {experience.position}
              </h1>

              {safeCompanyUrl ? (
                <a
                  href={safeCompanyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base sm:text-lg font-medium text-blue-400 hover:text-blue-300 transition-colors break-words"
                >
                  <span>{experience.companyName}</span>
                  <FiExternalLink className="w-4 h-4 shrink-0" />
                </a>
              ) : (
                <p className="text-base sm:text-lg font-medium text-gray-300 break-words">
                  {experience.companyName}
                </p>
              )}
            </div>
          </div>

          {/* Author & Updated Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-white/[0.08]">
            <Link
              href={ownerProfileHref}
              className="flex items-center gap-3 min-w-0 group"
            >
              <UserAvatar
                src={authorAvatar}
                name={authorName}
                size={40}
                className="w-10 h-10 border border-white/10"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                  {authorName}
                </p>
                <p className="text-xs text-gray-400 truncate">
                  {authorSubtitle}
                </p>
              </div>
            </Link>

            {updatedLabel && (
              <span className="text-xs text-gray-500 tabular-nums">
                Обновлено {updatedLabel}
              </span>
            )}
          </div>
        </header>

        {/* Description (Markdown) */}
        <section className="space-y-3">
          {trimmedDescription ? (
            <MarkdownContent content={trimmedDescription} />
          ) : (
            <p className="text-sm text-gray-500">
              Подробное описание задач и достижений не добавлено.
            </p>
          )}
        </section>

        {/* Tech Stack */}
        {experience.techStack && experience.techStack.length > 0 && (
          <div className="border-t border-white/[0.08] pt-5">
            <PageTechStackList
              techStack={experience.techStack}
              title="Стек технологий"
              emptyText={null}
              mode="both"
            />
          </div>
        )}
      </article>
    </div>
  );
};
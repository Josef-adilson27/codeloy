"use client";

import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  TeamleadProjectsDetails,
} from "@/api/auth/types";
import { Reviewer } from "@/api/project/types";
import { EditableSection } from "@/components/common/form/EditableSection";

import { Pagination } from "@/components/ui/Pagination";
import { DeveloperCompletedProject } from "@/components/userCompletedProjects/userAccount/DeveloperCompletedProject";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiChevronDown,
  FiChevronUp,
  FiClock,
  FiExternalLink,
  FiGithub,
  FiGitPullRequest,
  FiMessageSquare,
  FiStar,
  FiUsers,
} from "react-icons/fi";

import {
  DEVELOPER_USER_STATUS_META,
  formatRuDate,
  getDeveloperAverageScore,
  safeHttpHref,
  STATUS_META,
} from "./types";


const getStatusBadge = (status?: string | null) =>
  STATUS_META[status ?? ""] ?? {
    label: status || "Неизвестно",
    className: "bg-gray-800 text-gray-300 border-gray-700",
  };

const hasReviewContent = (
  review?: Partial<Reviewer> | Record<string, unknown> | null,
): review is Partial<Reviewer> => {
  if (!review || typeof review !== "object") return false;
  const r = review as Partial<Reviewer>;
  return Boolean(r.content || r.name || typeof r.mark === "number");
};

/* ============================================
   КАРТОЧКА ПРОЕКТА РАЗРАБОТЧИКА
   ============================================ */
export const DeveloperProjectDetailsCard = ({
  item,
}: {
  item: DeveloperProjectsDetails;
}) => {
  const [expanded, setExpanded] = useState(false);

  const isCompleted = item.developer_ProjectStatus === "COMPLETED";
  const statusBadge = getStatusBadge(item.developer_ProjectStatus);
  const userStatusBadge =
    DEVELOPER_USER_STATUS_META[item.developer_UserStatus] ?? null;

  const title = item.developer_ProjectName || item.project?.name || "Проект";
  const description =
    item.developer_ProjectDescription || item.project?.description;
  const techStack =
    item.developer_TechStackUsed?.length > 0
      ? item.developer_TechStackUsed
      : item.developer_ProjectTechStack?.length > 0
        ? item.developer_ProjectTechStack
        : (item.project?.techStack ?? []);

  const githubHref = safeHttpHref(
    item.developer_GithubRepo ?? item.project?.githubUrl,
  );
  const liveHref = safeHttpHref(item.project?.liveUrl);
  const avgScore = getDeveloperAverageScore(item);
  const startDate = formatRuDate(item.developer_ProjectCreatedAt);
  const completedDate = formatRuDate(item.developer_ProjectCompletedAt);

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 space-y-3.5 transition-colors hover:border-gray-700">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-base font-semibold text-white truncate">
              {title}
            </h4>
            <span
              className={`px-2 py-0.5 text-xs rounded-md border shrink-0 ${statusBadge.className}`}
            >
              {statusBadge.label}
            </span>
            {userStatusBadge && (
              <span
                className={`px-2 py-0.5 text-xs rounded-md border shrink-0 ${userStatusBadge.className}`}
              >
                {userStatusBadge.label}
              </span>
            )}
          </div>

          {description && (
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {githubHref && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700/70 text-xs text-gray-300 hover:text-white transition whitespace-nowrap"
            >
              <FiGithub className="w-3.5 h-3.5" />
              GitHub
            </a>
          )}
          {liveHref && (
            <a
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 text-xs text-blue-400 transition whitespace-nowrap"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              Демо
            </a>
          )}
          {item.developer_ProjectId && (
            <Link
              href={`/profile/search/project/${item.developer_ProjectId}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700/70 text-xs text-gray-200 transition whitespace-nowrap"
            >
              К проекту
            </Link>
          )}
        </div>
      </div>

      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-gray-800/70 border border-gray-700/50 text-xs text-gray-300"
            >
              {tech}
            </span>
          ))}
          {techStack.length > 6 && (
            <span className="px-1.5 py-0.5 text-xs text-gray-500 tabular-nums">
              +{techStack.length - 6}
            </span>
          )}
        </div>
      )}

      {/* Метрики участия */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2.5 border-t border-gray-800/80 text-xs">
        <div>
          <span className="text-gray-500">Задач выполнено</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.developer_TasksCompleted} / {item.developer_TasksAssigned}
          </p>
        </div>
        <div>
          <span className="text-gray-500">PR / Коммиты</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.developer_TotalPR} / {item.developer_CommitsCount}
          </p>
        </div>
        <div>
          <span className="text-gray-500">Команда</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.developer_TeamSize} чел.
          </p>
        </div>
        <div>
          <span className="text-gray-500">Оценка тимлида</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {isCompleted
              ? avgScore !== null
                ? `${avgScore.toFixed(1)} / 10`
                : "Не выставлена"
              : "После завершения"}
          </p>
        </div>
      </div>

      {/* Примечание об оценках / подробности завершённого проекта */}
      {!isCompleted ? (
        <p className="text-xs text-gray-500 flex items-center gap-1.5 pt-1">
          <FiClock className="w-3.5 h-3.5 text-gray-500 shrink-0" />
          Оценки и итоговые отзывы добавляются после завершения проекта
        </p>
      ) : (
        <div className="pt-2 border-t border-gray-800/80 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              {startDate && (
                <span className="inline-flex items-center gap-1">
                  <FiCalendar className="w-3.5 h-3.5" />
                  Начат: {startDate}
                </span>
              )}
              {completedDate && (
                <span className="inline-flex items-center gap-1 text-emerald-400/90">
                  <FiCheckCircle className="w-3.5 h-3.5" />
                  Завершён: {completedDate}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 transition whitespace-nowrap"
            >
              <span>{expanded ? "Скрыть детали" : "Подробный отчёт"}</span>
              {expanded ? (
                <FiChevronUp className="w-3.5 h-3.5" />
              ) : (
                <FiChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {expanded && (
            <DeveloperCompletedProject developerProjectsDetails={item} />
          )}
        </div>
      )}
    </div>
  );
};

/* ============================================
   КАРТОЧКА ПРОЕКТА ТИМЛИДА
   ============================================ */
export const TeamleadProjectDetailsCard = ({
  item,
}: {
  item: TeamleadProjectsDetails;
}) => {
  const [expanded, setExpanded] = useState(false);

  const isCompleted = item.teamlead_ProjectStatus === "COMPLETED";
  const statusBadge = getStatusBadge(item.teamlead_ProjectStatus);

  const title =
    item.teamlead_ProjectName ||
    item.project?.name ||
    `Проект #${item.teamlead_ProjectId}`;
  const description =
    item.teamlead_ProjectDescription || item.project?.description;
  const techStack = item.project?.techStack ?? [];

  const githubHref = safeHttpHref(
    item.teamlead_ProjectGitHubUrl ?? item.project?.githubUrl,
  );
  const liveHref = safeHttpHref(
    item.teamlead_ProjectLiveUrl ?? item.project?.liveUrl,
  );

  const completionRate =
    typeof item.teamlead_ProjectCompletionRate === "number"
      ? Math.round(item.teamlead_ProjectCompletionRate)
      : item.teamlead_ProjectTasksCount > 0
        ? Math.round(
            (item.teamlead_ProjectTasksCompleted /
              item.teamlead_ProjectTasksCount) *
              100,
          )
        : 0;

  const startDate = formatRuDate(
    item.teamlead_ProjectCreatedAt ??
      item.teamlead_ProjectStartedAt ??
      item.project?.createdAt,
  );
  const completedDate = formatRuDate(
    item.teamlead_ProjectCompletedAt ?? item.project?.completedAt,
  );

  const mentorReview = hasReviewContent(item.teamlead_ProjectMentorReview)
    ? item.teamlead_ProjectMentorReview
    : null;

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 space-y-3.5 transition-colors hover:border-gray-700">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-base font-semibold text-white truncate">
              {title}
            </h4>
            <span
              className={`px-2 py-0.5 text-xs rounded-md border shrink-0 ${statusBadge.className}`}
            >
              {statusBadge.label}
            </span>
          </div>

          {description && (
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {githubHref && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700/70 text-xs text-gray-300 hover:text-white transition whitespace-nowrap"
            >
              <FiGithub className="w-3.5 h-3.5" />
              GitHub
            </a>
          )}
          {liveHref && (
            <a
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 text-xs text-blue-400 transition whitespace-nowrap"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              Демо
            </a>
          )}
          <Link
            href={`/profile/search/project/${item.teamlead_ProjectId}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700/70 text-xs text-gray-200 transition whitespace-nowrap"
          >
            К проекту
          </Link>
        </div>
      </div>

      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-gray-800/70 border border-gray-700/50 text-xs text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2.5 border-t border-gray-800/80 text-xs">
        <div>
          <span className="text-gray-500">Задачи ({completionRate}%)</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.teamlead_ProjectTasksCompleted} /{" "}
            {item.teamlead_ProjectTasksCount}
          </p>
        </div>
        <div>
          <span className="text-gray-500">PR / Код-ревью</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.teamlead_ProjectTotalCheckedPR ||
              item.teamlead_ProjectTotalPRsChecked ||
              0}{" "}
            / {item.teamlead_ProjectCodeReviewsDone}
          </p>
        </div>
        <div>
          <span className="text-gray-500">Встреч / Команда</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.teamlead_ProjectMeetingsConducted} /{" "}
            {item.teamlead_ProjectTeamSize} чел.
          </p>
        </div>
        <div>
          <span className="text-gray-500">Оценка ментора</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {isCompleted
              ? typeof item.teamlead_ProjectMentorMark === "number" &&
                item.teamlead_ProjectMentorMark > 0
                ? `${item.teamlead_ProjectMentorMark.toFixed(1)}`
                : "Не выставлена"
              : "После завершения"}
          </p>
        </div>
      </div>

      {!isCompleted ? (
        <p className="text-xs text-gray-500 flex items-center gap-1.5 pt-1">
          <FiClock className="w-3.5 h-3.5 text-gray-500 shrink-0" />
          Оценка ментора и отзывы команды добавляются после завершения проекта
        </p>
      ) : (
        <div className="pt-2 border-t border-gray-800/80 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              {startDate && (
                <span className="inline-flex items-center gap-1">
                  <FiCalendar className="w-3.5 h-3.5" />
                  Начат: {startDate}
                </span>
              )}
              {completedDate && (
                <span className="inline-flex items-center gap-1 text-emerald-400/90">
                  <FiCheckCircle className="w-3.5 h-3.5" />
                  Завершён: {completedDate}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 transition whitespace-nowrap"
            >
              <span>{expanded ? "Скрыть детали" : "Подробности и отзывы"}</span>
              {expanded ? (
                <FiChevronUp className="w-3.5 h-3.5" />
              ) : (
                <FiChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {expanded && (
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs bg-gray-950/50 border border-gray-800/80 rounded-lg p-3">
                <div>
                  <span className="text-gray-500">Сдача в срок</span>
                  <p className="text-sm font-medium text-white tabular-nums mt-0.5">
                    {typeof item.teamlead_ProjectOnTimeDeliveryRate === "number"
                      ? `${Math.round(item.teamlead_ProjectOnTimeDeliveryRate)}%`
                      : "—"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Удержание команды</span>
                  <p className="text-sm font-medium text-white tabular-nums mt-0.5">
                    {typeof item.teamlead_ProjectTeamRetentionRate === "number"
                      ? `${Math.round(item.teamlead_ProjectTeamRetentionRate)}%`
                      : "—"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Оценка команды</span>
                  <p className="text-sm font-medium text-white tabular-nums mt-0.5">
                    {typeof item.teamlead_ProjectTeamMark === "number" &&
                    item.teamlead_ProjectTeamMark > 0
                      ? item.teamlead_ProjectTeamMark.toFixed(1)
                      : "—"}
                  </p>
                </div>
              </div>

              {item.teamlead_SelfReview && (
                <div className="rounded-lg bg-gray-950/50 border border-gray-800/80 p-3">
                  <p className="text-xs text-gray-500 mb-1">
                    Самооценка тимлида
                  </p>
                  <p className="text-sm text-gray-300 whitespace-pre-line">
                    {item.teamlead_SelfReview}
                  </p>
                </div>
              )}

              {mentorReview && (
                <div className="rounded-lg bg-gray-950/50 border border-gray-800/80 p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-amber-400 flex items-center gap-1.5">
                      <FiAward className="w-3.5 h-3.5" />
                      Отзыв ментора
                      {mentorReview.name ? `: ${mentorReview.name}` : ""}
                    </span>
                    {typeof mentorReview.mark === "number" && (
                      <span className="text-xs font-semibold text-white tabular-nums">
                        ★ {mentorReview.mark.toFixed(1)}
                      </span>
                    )}
                  </div>
                  {mentorReview.content && (
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {mentorReview.content}
                    </p>
                  )}
                </div>
              )}

              {Array.isArray(item.teamlead_ProjectTeamReviews) &&
                item.teamlead_ProjectTeamReviews.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs text-gray-500 flex items-center gap-1.5">
                      <FiMessageSquare className="w-3.5 h-3.5" />
                      Отзывы команды ({item.teamlead_ProjectTeamReviews.length})
                    </p>
                    <div className="space-y-2">
                      {item.teamlead_ProjectTeamReviews.map((rev, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg bg-gray-950/50 border border-gray-800/80 p-3 text-sm"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-medium text-white">
                              {rev.name || "Участник команды"}
                            </span>
                            {typeof rev.mark === "number" && (
                              <span className="text-xs text-amber-400 tabular-nums">
                                ★ {rev.mark}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-gray-300">
                            {rev.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ============================================
   КАРТОЧКА ПРОЕКТА МЕНТОРА
   ============================================ */
export const MentorProjectDetailsCard = ({
  item,
}: {
  item: MentorProjectsDetails;
}) => {
  const [expanded, setExpanded] = useState(false);

  const isCompleted = item.mentor_ProjectStatus === "COMPLETED";
  const statusBadge = getStatusBadge(item.mentor_ProjectStatus);

  const title = item.mentor_ProjectName || item.project?.name || "Проект";
  const description =
    item.mentor_ProjectDescription || item.project?.description;
  const techStack =
    item.mentor_ProjectTechStack?.length > 0
      ? item.mentor_ProjectTechStack
      : item.mentor_ProjectStack?.length > 0
        ? item.mentor_ProjectStack
        : (item.project?.techStack ?? []);

  const githubHref = safeHttpHref(
    item.mentor_GithubRepo ?? item.project?.githubUrl,
  );
  const startDate = formatRuDate(
    item.mentor_CreatedAt ?? item.mentor_ProjectCreatedAt,
  );
  const completedDate = formatRuDate(
    item.mentor_CompletedAt ?? item.mentor_ProjectCompletedAt,
  );

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 space-y-3.5 transition-colors hover:border-gray-700">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-base font-semibold text-white truncate">
              {title}
            </h4>
            <span
              className={`px-2 py-0.5 text-xs rounded-md border shrink-0 ${statusBadge.className}`}
            >
              {statusBadge.label}
            </span>
            {item.mentor_ProjectLevel && (
              <span className="px-2 py-0.5 text-xs rounded-md border border-gray-700/70 bg-gray-800/70 text-gray-300 shrink-0">
                {item.mentor_ProjectLevel}
              </span>
            )}
          </div>

          {description && (
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {githubHref && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700/70 text-xs text-gray-300 hover:text-white transition whitespace-nowrap"
            >
              <FiGithub className="w-3.5 h-3.5" />
              GitHub
            </a>
          )}
          {item.mentor_ProjectId && (
            <Link
              href={`/profile/search/project/${item.mentor_ProjectId}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700/70 text-xs text-gray-200 transition whitespace-nowrap"
            >
              К проекту
            </Link>
          )}
        </div>
      </div>

      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {techStack.slice(0, 6).map((tech: string) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-gray-800/70 border border-gray-700/50 text-xs text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2.5 border-t border-gray-800/80 text-xs">
        <div>
          <span className="text-gray-500">Задачи проекта</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.mentor_TasksCompleted} / {item.mentor_TasksTotal}
          </p>
        </div>
        <div>
          <span className="text-gray-500">Арх. / Код-ревью</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.mentor_ArchitectureReviews} / {item.mentor_CodeReviewsDone}
          </p>
        </div>
        <div>
          <span className="text-gray-500">Советов / Встреч</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {item.mentor_TotalAdvicesGiven} / {item.mentor_MeetingsConducted}
          </p>
        </div>
        <div>
          <span className="text-gray-500">Оценка ментора</span>
          <p className="text-sm font-medium text-white tabular-nums mt-0.5">
            {isCompleted
              ? typeof item.mentor_MentorMark === "number" &&
                item.mentor_MentorMark > 0
                ? `${item.mentor_MentorMark.toFixed(1)}`
                : "Не выставлена"
              : "После завершения"}
          </p>
        </div>
      </div>

      {!isCompleted ? (
        <p className="text-xs text-gray-500 flex items-center gap-1.5 pt-1">
          <FiClock className="w-3.5 h-3.5 text-gray-500 shrink-0" />
          Оценка менторства и отзывы команды добавляются после завершения
          проекта
        </p>
      ) : (
        <div className="pt-2 border-t border-gray-800/80 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              {startDate && (
                <span className="inline-flex items-center gap-1">
                  <FiCalendar className="w-3.5 h-3.5" />
                  Начат: {startDate}
                </span>
              )}
              {completedDate && (
                <span className="inline-flex items-center gap-1 text-emerald-400/90">
                  <FiCheckCircle className="w-3.5 h-3.5" />
                  Завершён: {completedDate}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 transition whitespace-nowrap"
            >
              <span>{expanded ? "Скрыть детали" : "Подробности и отзывы"}</span>
              {expanded ? (
                <FiChevronUp className="w-3.5 h-3.5" />
              ) : (
                <FiChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {expanded && (
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs bg-gray-950/50 border border-gray-800/80 rounded-lg p-3">
                <div>
                  <span className="text-gray-500">Рост команды</span>
                  <p className="text-sm font-medium text-white tabular-nums mt-0.5">
                    {typeof item.mentor_TeamGrowth === "number"
                      ? `${item.mentor_TeamGrowth}%`
                      : "—"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Удовлетворённость</span>
                  <p className="text-sm font-medium text-white tabular-nums mt-0.5">
                    {typeof item.mentor_TeamSatisfaction === "number"
                      ? `${item.mentor_TeamSatisfaction.toFixed(1)}`
                      : "—"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Проверено PR</span>
                  <p className="text-sm font-medium text-white tabular-nums mt-0.5">
                    {item.mentor_TotalPRsChecked}
                  </p>
                </div>
              </div>

              {item.mentor_MentorReview && (
                <div className="rounded-lg bg-gray-950/50 border border-gray-800/80 p-3">
                  <p className="text-xs text-gray-500 mb-1">Итоговый отзыв</p>
                  <p className="text-sm text-gray-300 whitespace-pre-line">
                    {item.mentor_MentorReview}
                  </p>
                </div>
              )}

              {item.mentor_TeamleadReview && (
                <div className="rounded-lg bg-gray-950/50 border border-gray-800/80 p-3">
                  <p className="text-xs text-gray-500 mb-1">Отзыв тимлида</p>
                  <p className="text-sm text-gray-300 whitespace-pre-line">
                    {item.mentor_TeamleadReview}
                  </p>
                </div>
              )}

              {Array.isArray(item.mentor_TeamReviews) &&
                item.mentor_TeamReviews.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs text-gray-500 flex items-center gap-1.5">
                      <FiUsers className="w-3.5 h-3.5" />
                      Отзывы команды ({item.mentor_TeamReviews.length})
                    </p>
                    <div className="space-y-2">
                      {item.mentor_TeamReviews.map((rev, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg bg-gray-950/50 border border-gray-800/80 p-3 text-sm"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-medium text-white">
                              {rev.name || "Участник команды"}
                            </span>
                            {typeof rev.rating === "number" && (
                              <span className="text-xs text-amber-400 tabular-nums inline-flex items-center gap-1">
                                <FiStar className="w-3 h-3" />
                                {rev.rating}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-gray-300">
                            {rev.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};


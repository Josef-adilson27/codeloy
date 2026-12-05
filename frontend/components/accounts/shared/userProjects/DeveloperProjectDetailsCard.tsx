"use client";

import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  TeamleadProjectsDetails,
} from "@/api/auth/types";
import { Reviewer } from "@/api/project/types";

import Link from "next/link";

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
  getTeamleadAverageScore,
  safeHttpHref,
  STATUS_META,
} from "../../user/utils";
import { use, useState } from "react";
import { useAppUserData } from "@/contexts/AppUserDataContext";

const getStatusBadge = (status?: string | null) =>
  STATUS_META[status ?? ""] ?? {
    label: status || "Неизвестно",
    className: "bg-gray-800 text-gray-300 border-gray-700",
  };

export const DeveloperProjectDetailsCard = ({
  item,
}: {
  item: DeveloperProjectsDetails;
}) => {
  const [expanded, setExpanded] = useState(false);
  const { user } = useAppUserData();

  const isOwn = user.id == item.developer_UserId;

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
  const completed_project_href = isOwn
    ? `account/completed_project/${item.developer_ProjectId}`
    : `completed_project/${item.developer_ProjectId}`;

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
              href={completed_project_href}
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
        </div>
      )}
    </div>
  );
};
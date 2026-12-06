"use client";

import Link from "next/link";
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiExternalLink,
  FiGithub,
} from "react-icons/fi";
import {
  DeveloperProjectsDetails,
  TeamleadProjectsDetails,
} from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  DEVELOPER_USER_STATUS_META,
  formatRuDate,
  getCompletedProjectHref,
  getDeveloperAverageScore,
  getTeamleadAverageScore,
  safeHttpHref,
  STATUS_META,
} from "../utils";

export type ProjectDetailsCardProps =
  | { role: "DEVELOPER"; item: DeveloperProjectsDetails }
  | { role: "TEAMLEAD"; item: TeamleadProjectsDetails };

interface NormalizedProjectCard {
  title: string;
  description?: string | null;
  status?: string | null;
  userStatusBadge: { label: string; className: string } | null;
  techStack: string[];
  githubHref?: string;
  liveHref?: string;
  projectHref?: string;
  isCompleted: boolean;
  startDate: string | null;
  completedDate: string | null;
  metrics: { label: string; value: string }[];
}

const getStatusBadge = (status?: string | null) =>
  STATUS_META[status ?? ""] ?? {
    label: status || "Неизвестно",
    className: "bg-gray-800 text-gray-300 border-gray-700",
  };

const normalizeProjectDetails = (
  props: ProjectDetailsCardProps,
  currentUserId?: string,
): NormalizedProjectCard => {
  if (props.role === "DEVELOPER") {
    const { item } = props;
    const isOwn = currentUserId === item.developer_UserId;
    const isCompleted = item.developer_ProjectStatus === "COMPLETED";
    const avgScore = getDeveloperAverageScore(item);
    const techStack =
      item.developer_TechStackUsed?.length > 0
        ? item.developer_TechStackUsed
        : item.developer_ProjectTechStack?.length > 0
          ? item.developer_ProjectTechStack
          : (item.project?.techStack ?? []);

    return {
      title: item.developer_ProjectName || item.project?.name || "Проект",
      description: item.developer_ProjectDescription || item.project?.description,
      status: item.developer_ProjectStatus,
      userStatusBadge: DEVELOPER_USER_STATUS_META[item.developer_UserStatus] ?? null,
      techStack,
      githubHref: safeHttpHref(item.developer_GithubRepo ?? item.project?.githubUrl),
      liveHref: safeHttpHref(item.project?.liveUrl),
      projectHref: item.developer_ProjectId
        ? getCompletedProjectHref(item.developer_ProjectId, isOwn)
        : undefined,
      isCompleted,
      startDate: formatRuDate(item.developer_ProjectCreatedAt),
      completedDate: formatRuDate(item.developer_ProjectCompletedAt),
      metrics: [
        {
          label: "Задач выполнено",
          value: `${item.developer_TasksCompleted} / ${item.developer_TasksAssigned}`,
        },
        {
          label: "PR / Коммиты",
          value: `${item.developer_TotalPR} / ${item.developer_CommitsCount}`,
        },
        {
          label: "Команда",
          value: `${item.developer_TeamSize} чел.`,
        },
        {
          label: "Оценка тимлида",
          value: isCompleted
            ? avgScore !== null
              ? `${avgScore.toFixed(1)} / 10`
              : "Не выставлена"
            : "После завершения",
        },
      ],
    };
  }

  const { item } = props;
  const isOwn = currentUserId === item.teamlead_UserId;
  const isCompleted = item.teamlead_ProjectStatus === "COMPLETED";
  const avgScore = getTeamleadAverageScore(item);
  const checkedPrCount =
    item.teamlead_ProjectTotalCheckedPR ??
    item.teamlead_ProjectTotalPRsChecked ??
    0;

  return {
    title: item.teamlead_ProjectName || item.project?.name || "Проект",
    description: item.teamlead_ProjectDescription || item.project?.description,
    status: item.teamlead_ProjectStatus,
    userStatusBadge: null,
    techStack: item.project?.techStack ?? [],
    githubHref: safeHttpHref(
      item.teamlead_ProjectGitHubUrl ?? item.project?.githubUrl,
    ),
    liveHref: safeHttpHref(item.teamlead_ProjectLiveUrl ?? item.project?.liveUrl),
    projectHref: item.teamlead_ProjectId
      ? getCompletedProjectHref(item.teamlead_ProjectId, isOwn)
      : undefined,
    isCompleted,
    startDate: formatRuDate(item.teamlead_ProjectStartedAt),
    completedDate: formatRuDate(item.teamlead_ProjectCompletedAt),
    metrics: [
      {
        label: "Задач выполнено",
        value: `${item.teamlead_ProjectTasksCompleted} / ${item.teamlead_ProjectTasksCount}`,
      },
      {
        label: "Проверено PR / Ревью",
        value: `${checkedPrCount} / ${item.teamlead_ProjectCodeReviewsDone}`,
      },
      {
        label: "Команда / Встречи",
        value: `${item.teamlead_ProjectTeamSize} чел. · ${item.teamlead_ProjectMeetingsConducted}`,
      },
      {
        label: "Оценка ментора",
        value: isCompleted
          ? avgScore !== null
            ? `${avgScore.toFixed(1)} / 10`
            : "Не выставлена"
          : "После завершения",
      },
    ],
  };
};

export const ProjectDetailsCard = (props: ProjectDetailsCardProps) => {
  const { user } = useAppUserData();
  const data = normalizeProjectDetails(props, user?.id);
  const statusBadge = getStatusBadge(data.status);

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4 space-y-3.5 transition-colors hover:border-gray-700">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-base font-semibold text-white truncate">
              {data.title}
            </h4>
            <span
              className={`px-2 py-0.5 text-xs rounded-md border shrink-0 ${statusBadge.className}`}
            >
              {statusBadge.label}
            </span>
            {data.userStatusBadge && (
              <span
                className={`px-2 py-0.5 text-xs rounded-md border shrink-0 ${data.userStatusBadge.className}`}
              >
                {data.userStatusBadge.label}
              </span>
            )}
          </div>

          {data.description && (
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">
              {data.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {data.githubHref && (
            <a
              href={data.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700/70 text-xs text-gray-300 hover:text-white transition whitespace-nowrap"
            >
              <FiGithub className="w-3.5 h-3.5" />
              GitHub
            </a>
          )}
          {data.liveHref && (
            <a
              href={data.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 text-xs text-blue-400 transition whitespace-nowrap"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              Демо
            </a>
          )}
          {data.projectHref && (
            <Link
              href={data.projectHref}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-800 border border-gray-700/70 text-xs text-gray-200 hover:text-white transition whitespace-nowrap"
            >
              К проекту
            </Link>
          )}
        </div>
      </div>

      {data.techStack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {data.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-gray-800/70 border border-gray-700/50 text-xs text-gray-300"
            >
              {tech}
            </span>
          ))}
          {data.techStack.length > 6 && (
            <span className="px-1.5 py-0.5 text-xs text-gray-500 tabular-nums">
              +{data.techStack.length - 6}
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2.5 border-t border-gray-800/80 text-xs">
        {data.metrics.map((metric) => (
          <div key={metric.label}>
            <span className="text-gray-500">{metric.label}</span>
            <p className="text-sm font-medium text-white tabular-nums mt-0.5">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {!data.isCompleted ? (
        <p className="text-xs text-gray-500 flex items-center gap-1.5 pt-1">
          <FiClock className="w-3.5 h-3.5 text-gray-500 shrink-0" />
          Оценки и итоговые отзывы добавляются после завершения проекта
        </p>
      ) : (
        (data.startDate || data.completedDate) && (
          <div className="pt-2 border-t border-gray-800/80 flex flex-wrap items-center gap-3 text-xs text-gray-500 tabular-nums">
            {data.startDate && (
              <span className="inline-flex items-center gap-1">
                <FiCalendar className="w-3.5 h-3.5" />
                Начат: {data.startDate}
              </span>
            )}
            {data.completedDate && (
              <span className="inline-flex items-center gap-1 text-emerald-400/90">
                <FiCheckCircle className="w-3.5 h-3.5" />
                Завершён: {data.completedDate}
              </span>
            )}
          </div>
        )
      )}
    </div>
  );
};

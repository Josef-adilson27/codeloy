"use client";

import { User } from "@/api/auth/types";
import { IconType } from "react-icons";
import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiGitPullRequest,
  FiLayers,
  FiMessageSquare,
  FiStar,
  FiUsers,
} from "react-icons/fi";
import { getDeveloperAverageScore, RoleProjectsPayload } from "./utils";

interface StatCardItem {
  label: string;
  value: string | number;
  hint?: string;
  icon: IconType;
  iconClass: string;
}

interface UserProfileStatsCardProps {
  user: User;
  roleProjects: RoleProjectsPayload;
}

const buildStatsForRole = (
  user: User,
  roleProjects: RoleProjectsPayload,
): StatCardItem[] => {
  switch (roleProjects.role) {
    case "DEVELOPER": {
      const list = roleProjects.projects;
      const completed = list.filter(
        (p) => p.developer_ProjectStatus === "COMPLETED",
      );
      const tasksCompleted = list.reduce(
        (sum, p) => sum + (p.developer_TasksCompleted || 0),
        0,
      );
      const totalPr = list.reduce((sum, p) => sum + (p.developer_TotalPR || 0), 0);
      const ratedCompleted = completed
        .map(getDeveloperAverageScore)
        .filter((v): v is number => v !== null);
      const avgMark =
        ratedCompleted.length > 0
          ? (
              ratedCompleted.reduce((a, b) => a + b, 0) / ratedCompleted.length
            ).toFixed(1)
          : "—";

      return [
        {
          label: "Завершено проектов",
          value: user.completedProjectsCount || completed.length,
          icon: FiCheckCircle,
          iconClass: "text-emerald-400",
        },
        {
          label: "Выполнено задач",
          value: tasksCompleted,
          icon: FiLayers,
          iconClass: "text-blue-400",
        },
        {
          label: "Pull Requests",
          value: totalPr,
          icon: FiGitPullRequest,
          iconClass: "text-indigo-400",
        },
        {
          label: "Оценка тимлида",
          value: avgMark === "—" ? "—" : `${avgMark}/10`,
          hint: avgMark === "—" ? "После завершения" : undefined,
          icon: FiStar,
          iconClass: "text-amber-400",
        },
      ];
    }

    case "TEAMLEAD": {
      const list = roleProjects.projects;
      const completed = list.filter(
        (p) => p.teamlead_ProjectStatus === "COMPLETED",
      );
      const tasksCompleted = list.reduce(
        (sum, p) => sum + (p.teamlead_ProjectTasksCompleted || 0),
        0,
      );
      const checkedPr = list.reduce(
        (sum, p) =>
          sum +
          (p.teamlead_ProjectTotalCheckedPR ||
            p.teamlead_ProjectTotalPRsChecked ||
            0),
        0,
      );
      const marks = completed
        .map((p) => p.teamlead_ProjectMentorMark)
        .filter((m): m is number => typeof m === "number" && m > 0);
      const avgMentorMark =
        marks.length > 0
          ? (marks.reduce((a, b) => a + b, 0) / marks.length).toFixed(1)
          : "—";

      return [
        {
          label: "Завершено проектов",
          value: user.completedProjectsCount || completed.length,
          icon: FiCheckCircle,
          iconClass: "text-emerald-400",
        },
        {
          label: "Задач закрыто",
          value: tasksCompleted,
          icon: FiLayers,
          iconClass: "text-blue-400",
        },
        {
          label: "PR проверено",
          value: checkedPr,
          icon: FiGitPullRequest,
          iconClass: "text-indigo-400",
        },
        {
          label: "Оценка ментора",
          value: avgMentorMark,
          hint: avgMentorMark === "—" ? "После завершения" : undefined,
          icon: FiAward,
          iconClass: "text-amber-400",
        },
      ];
    }

    case "MENTOR": {
      const list = roleProjects.projects;
      const completed = list.filter(
        (p) => p.mentor_ProjectStatus === "COMPLETED",
      );
      const totalReviews = list.reduce(
        (sum, p) =>
          sum +
          (p.mentor_ArchitectureReviews || 0) +
          (p.mentor_CodeReviewsDone || 0),
        0,
      );
      const totalAdvices = list.reduce(
        (sum, p) => sum + (p.mentor_TotalAdvicesGiven || 0),
        0,
      );
      const marks = completed
        .map((p) => p.mentor_MentorMark)
        .filter((m): m is number => typeof m === "number" && m > 0);
      const avgMark =
        marks.length > 0
          ? (marks.reduce((a, b) => a + b, 0) / marks.length).toFixed(1)
          : "—";

      return [
        {
          label: "Завершено проектов",
          value: user.completedProjectsCount || completed.length,
          icon: FiCheckCircle,
          iconClass: "text-emerald-400",
        },
        {
          label: "Код и арх. ревью",
          value: totalReviews,
          icon: FiBookOpen,
          iconClass: "text-blue-400",
        },
        {
          label: "Дано советов",
          value: totalAdvices,
          icon: FiMessageSquare,
          iconClass: "text-indigo-400",
        },
        {
          label: "Оценка менторства",
          value: avgMark,
          hint: avgMark === "—" ? "После завершения" : undefined,
          icon: FiAward,
          iconClass: "text-amber-400",
        },
      ];
    }

    default:
      return [
        {
          label: "Рейтинг",
          value: user.rating ?? 0,
          icon: FiStar,
          iconClass: "text-amber-400",
        },
        {
          label: "Проектов",
          value: user.completedProjectsCount ?? 0,
          icon: FiCheckCircle,
          iconClass: "text-emerald-400",
        },
        {
          label: "Отзывов",
          value: user.reviewsCount ?? 0,
          icon: FiMessageSquare,
          iconClass: "text-blue-400",
        },
        {
          label: "Опыт (лет)",
          value: user.experience ?? 0,
          icon: FiUsers,
          iconClass: "text-indigo-400",
        },
      ];
  }
};

export const UserProfileStatsCard = ({
  user,
  roleProjects,
}: UserProfileStatsCardProps) => {
  const stats = buildStatsForRole(user, roleProjects);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="card-primary p-4">
          <div className="flex items-start gap-3">
            <div
              className={`p-2 rounded-lg bg-gray-800/70 border border-gray-700/50 shrink-0 ${stat.iconClass}`}
            >
              <stat.icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-lg sm:text-xl font-semibold text-white tabular-nums leading-tight">
                {stat.value}
              </p>
              <p className="text-xs text-gray-500 mt-0.5 truncate">
                {stat.label}
              </p>
              {stat.hint && (
                <p className="text-[11px] text-gray-600 mt-0.5">{stat.hint}</p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
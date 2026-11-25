"use client";

import { FiBookOpen, FiBriefcase, FiFolder, FiUsers } from "react-icons/fi";
import type { AdminDashboardOverview } from "@/api/admin/types";

interface AdminStatsGridProps {
  overview: AdminDashboardOverview;
}

export const AdminStatsGrid = ({ overview }: AdminStatsGridProps) => {
  const cards = [
    {
      label: "Пользователи",
      value: overview.totalUsers,
      details: `${overview.activeUsers} активных · ${overview.blockedUsers} в бане`,
      recent: `+${overview.newUsersLast7Days} за 7 дн.`,
      icon: FiUsers,
      iconClass: "text-sky-400 bg-sky-500/10",
    },
    {
      label: "Проекты",
      value: overview.totalProjects,
      details: `${overview.activeProjects} активных проектов`,
      recent: `+${overview.newProjectsLast7Days} за 7 дн.`,
      icon: FiFolder,
      iconClass: "text-emerald-400 bg-emerald-500/10",
    },
    {
      label: "Вакансии на проекты",
      value: overview.openPositionsCount,
      details: `${overview.openVacancies} из ${overview.totalVacancies} вакансий открыты`,
      recent: '',
      icon: FiBriefcase,
      iconClass: "text-amber-400 bg-amber-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-gray-400">
                {card.label}
              </span>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${card.iconClass}`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {card.value.toLocaleString("ru-RU")}
              </p>
              <span className="text-xs text-gray-400 tabular-nums whitespace-nowrap">
                {card.recent}
              </span>
            </div>

            <p className="text-xs text-gray-500 pt-2 border-t border-white/[0.06] tabular-nums">
              {card.details}
            </p>
          </div>
        );
      })}
    </div>
  );
};

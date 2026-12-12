"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiFolder, FiStar, FiUsers } from "react-icons/fi";
import type { AdminDashboardStatsResponse } from "@/api/admin/types";
import {
  formatShortDate,
  getProjectStatusMeta,
  getRoleLabel,
  getUserStatusMeta,
} from "./constants";
import { getAreaLabel } from "@/constants/areas";

interface AdminOverviewSectionProps {
  stats: AdminDashboardStatsResponse;
  onSelectTab: (tab: "users" | "projects" | "vacancies") => void;
}

export const AdminOverviewSection = ({
  stats,
  onSelectTab,
}: AdminOverviewSectionProps) => {
  const totalUsers = Math.max(1, stats.overview.totalUsers);
  const totalProjects = Math.max(1, stats.overview.totalProjects);

  const roleBars = [
    {
      label: "Разработчики",
      count: stats.rolesBreakdown.DEVELOPER ?? 0,
      barClass: "bg-sky-500",
    },
    {
      label: "Тимлиды",
      count: stats.rolesBreakdown.TEAMLEAD ?? 0,
      barClass: "bg-indigo-500",
    },
    {
      label: "Менторы",
      count: stats.rolesBreakdown.MENTOR ?? 0,
      barClass: "bg-amber-500",
    },
    {
      label: "Администраторы",
      count: stats.rolesBreakdown.ADMIN ?? 0,
      barClass: "bg-rose-500",
    },
  ];

  const projectBars = [
    {
      label: "Активные",
      count: stats.projectStatusBreakdown.ACTIVE ?? 0,
      barClass: "bg-emerald-500",
    },
    {
      label: "На паузе",
      count: stats.projectStatusBreakdown.PAUSED ?? 0,
      barClass: "bg-amber-500",
    },
    {
      label: "Завершённые",
      count: stats.projectStatusBreakdown.COMPLETED ?? 0,
      barClass: "bg-sky-500",
    },
    {
      label: "Архив",
      count: stats.projectStatusBreakdown.ARCHIVED ?? 0,
      barClass: "bg-slate-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Breakdown Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-white">
                Распределение по ролям
              </h2>
              <p className="text-xs text-gray-500">
                Состав участников платформы
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("users")}
              className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Все пользователи
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3 pt-1">
            {roleBars.map((item) => {
              const pct = Math.round((item.count / totalUsers) * 100);
              return (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300">{item.label}</span>
                    <span className="text-gray-400 tabular-nums">
                      {item.count} · {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.barClass}`}
                      style={{ width: `${Math.max(item.count > 0 ? 3 : 0, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-white">
                Статусы проектов
              </h2>
              <p className="text-xs text-gray-500">
                Текущее состояние командных проектов
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("projects")}
              className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Все проекты
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3 pt-1">
            {projectBars.map((item) => {
              const pct = Math.round((item.count / totalProjects) * 100);
              return (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300">{item.label}</span>
                    <span className="text-gray-400 tabular-nums">
                      {item.count} · {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.barClass}`}
                      style={{ width: `${Math.max(item.count > 0 ? 3 : 0, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Users & Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FiUsers className="w-4 h-4 text-sky-400" />
              <h3 className="text-sm font-semibold text-white">
                Новые пользователи
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("users")}
              className="text-xs text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Управлять
            </button>
          </div>

          {stats.recentUsers.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-gray-500">
              Пользователей пока нет
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {stats.recentUsers.map((user) => {
                const statusMeta = getUserStatusMeta(user.status);
                return (
                  <Link
                    key={user.id}
                    href={`/profile/search/user/${user.id}`}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-white/[0.03] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        width={36}
                        height={36}
                        src={user.avatar || "/default-avatar.png"}
                        alt={user.name}
                        unoptimized
                        className="w-9 h-9 rounded-full object-cover shrink-0 bg-white/[0.05]"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {getRoleLabel(user.role)}
                          <span aria-hidden="true"> · </span>
                          <span className={statusMeta.textClass}>
                            {statusMeta.label}
                          </span>
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums">
                            {formatShortDate(user.joinedAt)}
                          </span>
                        </p>
                      </div>
                    </div>
                    <FiArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white shrink-0 transition-colors" />
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FiFolder className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">
                Недавние проекты
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("projects")}
              className="text-xs text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Управлять
            </button>
          </div>

          {stats.recentProjects.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-gray-500">
              Проектов пока нет
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {stats.recentProjects.map((project) => {
                const statusMeta = getProjectStatusMeta(project.status);
                return (
                  <Link
                    key={project.id}
                    href={`/profile/search/project/${project.id}`}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-white/[0.03] transition-colors group"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                        {project.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        <span className={statusMeta.textClass}>
                          {statusMeta.label}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{getAreaLabel(project.area)}</span>
                        {project.teamlead?.name && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span>{project.teamlead.name}</span>
                          </>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs text-gray-400 flex items-center gap-1 tabular-nums">
                        <FiStar className="w-3.5 h-3.5 text-amber-400" />
                        {project.rating.toFixed(1)}
                      </span>
                      <FiArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

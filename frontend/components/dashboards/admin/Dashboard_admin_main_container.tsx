"use client";

import { useState } from "react";
import {
  FiActivity,
  FiBriefcase,
  FiFolder,
  FiRefreshCw,
  FiUsers,
} from "react-icons/fi";
import { useAdminDashboardStats } from "@/api/admin/admin.hooks";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import { AdminDashboardSkeleton } from "@/components/skeletons/AdminDashboardSkeleton";
import { TabButtons } from "@/components/ui/TabButtons";
import { AdminOverviewSection } from "./AdminOverviewSection";
import { AdminProjectsSection } from "./AdminProjectsSection";
import { AdminStatsGrid } from "./AdminStatsGrid";
import { AdminUsersSection } from "./AdminUsersSection";
import { AdminVacanciesSection } from "./AdminVacanciesSection";

type AdminTab = "overview" | "users" | "projects" | "vacancies";

export default function DashboardAdminMainContainer() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const { data: stats, isLoading, isFetching, isError, refetch } =
    useAdminDashboardStats();

  if (isLoading && !stats) {
    return <AdminDashboardSkeleton />;
  }

  if (isError || !stats) {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-10 flex justify-center">
        <ErrorDisplay onRetry={refetch} />
      </div>
    );
  }

  const tabs: Array<{
    id: AdminTab;
    label: string;
    count?: number;
    icon: React.ReactNode;
  }> = [
    {
      id: "overview",
      label: "Обзор",
      icon: <FiActivity className="w-4 h-4" />,
    },
    {
      id: "users",
      label: "Пользователи",
      count: stats.overview.totalUsers,
      icon: <FiUsers className="w-4 h-4" />,
    },
    {
      id: "projects",
      label: "Проекты",
      count: stats.overview.totalProjects,
      icon: <FiFolder className="w-4 h-4" />,
    },
    {
      id: "vacancies",
      label: "Вакансии",
      count: stats.overview.totalVacancies,
      icon: <FiBriefcase className="w-4 h-4" />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Панель администратора
          </h1>
          <p className="text-sm text-gray-400">
            Управление пользователями, проектами и открытыми ролями платформы
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="px-4 py-2 rounded-xl bg-[var(--card-primary)] border border-[var(--border-card)] text-sm font-medium text-gray-200 hover:text-white flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 w-max cursor-pointer disabled:opacity-50"
        >
          <FiRefreshCw
            className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
          />
          Обновить сводку
        </button>
      </div>
      
      {/* Real Platform Metrics */}
      <AdminStatsGrid overview={stats.overview} />
 
      {/* Section Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <TabButtons
            key={tab.id}
            theme="blue"
            size="md"
            icon={tab.icon}
            active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex-none whitespace-nowrap shrink-0"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span className="ml-1 text-xs opacity-75 tabular-nums">
                ({tab.count})
              </span>
            )}
          </TabButtons>
        ))}
      </div>

      {/* Active View */}
      {activeTab === "overview" && (
        <AdminOverviewSection
          stats={stats}
          onSelectTab={(nextTab) => setActiveTab(nextTab)}
        />
      )}
      {activeTab === "users" && <AdminUsersSection />}
      {activeTab === "projects" && <AdminProjectsSection />}
      {activeTab === "vacancies" && <AdminVacanciesSection />}
    </div>
  );
}

"use client";
import { Project } from "@/types/project";
import { User } from "@/types/user";
import Link from "next/link";
import { useState, useMemo } from "react";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiBell,
  FiBriefcase,
  FiChevronRight,
  FiDownload,
  FiFileText,
  FiFilter,
  FiMessageSquare,
  FiMoreVertical,
  FiRefreshCw,
  FiSearch,
  FiShield,
  FiTrendingUp,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { AdminUserSearch } from "./search/user_search/AdminUserSearch";
import { AdminProjectSearch } from "./search/project_search/AdminProjectSearch";
import { LuFolderGit } from "react-icons/lu";
import { TabButtons } from "@/components/ui/TabButtons";

const tabs = [
  {
    id: "users",
    label: "Пользователи",
    icon: <LuFolderGit className="w-4 h-4" />,
    description: "Пользователи",
  },

  {
    id: "projects",
    label: "Проекты",
    icon: <FiUser className="w-4 h-4" />,
    description: "Проекты",
  },
];

// ============================================
// ТИПЫ
// ============================================
type AdminStats = {
  totalUsers: number;
  activeUsers: number;
  totalProjects: number;
  activeProjects: number;
  totalVacancies: number;
  activeVacancies: number;
  totalJoinRequests: number;
  pendingJoinRequests: number;
  totalNotifications: number;
  unreadNotifications: number;
  revenue: {
    total: number;
    growth: number;
    breakdown: {
      subscriptions: number;
      commissions: number;
      premium: number;
    };
  };
  userGrowth: {
    daily: number[];
    weekly: number[];
    monthly: number[];
  };
};

// ============================================
// МОКОВЫЕ ДАННЫЕ
// ============================================
const MOCK_STATS: AdminStats = {
  totalUsers: 1247,
  activeUsers: 892,
  totalProjects: 156,
  activeProjects: 89,
  totalVacancies: 45,
  activeVacancies: 28,
  totalJoinRequests: 234,
  pendingJoinRequests: 18,
  totalNotifications: 567,
  unreadNotifications: 42,
  revenue: {
    total: 2845000,
    growth: 12.5,
    breakdown: {
      subscriptions: 1845000,
      commissions: 670000,
      premium: 330000,
    },
  },
  userGrowth: {
    daily: [12, 8, 15, 22, 18, 25, 30],
    weekly: [45, 52, 68, 75, 82, 90, 105],
    monthly: [120, 145, 168, 190, 210, 245, 280],
  },
};

const StatsGrid = ({ stats }: { stats: AdminStats }) => {
  const statCards = [
    {
      label: "Всего пользователей",
      value: stats.totalUsers,
      change: "+12%",
      trend: "up",
      icon: FiUsers,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Активных проектов",
      value: stats.activeProjects,
      change: "+5%",
      trend: "up",
      icon: FiBriefcase,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      label: "Вакансий",
      value: stats.activeVacancies,
      change: "-3%",
      trend: "down",
      icon: FiFileText,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      label: "Заявок на рассмотрении",
      value: stats.pendingJoinRequests,
      change: "+8%",
      trend: "up",
      icon: FiMessageSquare,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Доход (₽)",
      value: stats.revenue.total.toLocaleString(),
      change: "+12.5%",
      trend: "up",
      icon: FiTrendingUp,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Непрочитанных уведомлений",
      value: stats.unreadNotifications,
      change: "+2%",
      trend: "up",
      icon: FiBell,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {statCards.map((card) => (
        <div
          key={card.label}
          className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4 hover:border-gray-600/50 transition"
        >
          <div className="flex items-center justify-between">
            <div className={`p-2 rounded-lg ${card.bg}`}>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </div>
            <span
              className={`text-xs font-medium flex items-center gap-0.5 ${
                card.trend === "up" ? "text-green-400" : "text-red-400"
              }`}
            >
              {card.change}
              {card.trend === "up" ? (
                <FiArrowUpRight className="w-3 h-3" />
              ) : (
                <FiArrowDownRight className="w-3 h-3" />
              )}
            </span>
          </div>
          <p className="text-2xl font-bold text-white mt-2">{card.value}</p>
          <p className="text-xs text-gray-500">{card.label}</p>
        </div>
      ))}
    </div>
  );
};

const RevenueChart = ({ stats }: { stats: AdminStats }) => {
  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-white font-semibold">Доходы</h3>
          <p className="text-sm text-gray-500">
            Распределение доходов по категориям
          </p>
        </div>
        <button className="text-sm text-blue-400 hover:underline flex items-center gap-1">
          Подробнее
          <FiChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: "Подписки",
            value: stats.revenue.breakdown.subscriptions,
            color: "from-blue-500 to-blue-400",
          },
          {
            label: "Комиссии",
            value: stats.revenue.breakdown.commissions,
            color: "from-purple-500 to-purple-400",
          },
          {
            label: "Премиум",
            value: stats.revenue.breakdown.premium,
            color: "from-emerald-500 to-emerald-400",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-gray-900/50 rounded-lg p-3 text-center"
          >
            <div
              className={`h-1.5 bg-gradient-to-r ${item.color} rounded-full mb-2`}
              style={{
                width: `${(item.value / stats.revenue.total) * 100}%`,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            />
            <p className="text-white font-medium">
              {item.value.toLocaleString()} ₽
            </p>
            <p className="text-xs text-gray-500">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-gray-700/30 flex justify-between text-sm">
        <span className="text-gray-500">Общий доход</span>
        <span className="text-white font-bold">
          {stats.revenue.total.toLocaleString()} ₽
        </span>
      </div>
    </div>
  );
};

export default function DashboardAdminMainContainer() {
  const [activeTab, setActiveTab] = useState<"users" | "subscription">("users");

  return (
    <div className="min-h-screen  text-gray-200">
      <main className="mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Заголовок */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Панель администратора
            </h1>
            <p className="text-gray-400 mt-1">
              Управление платформой TeamUp Dev
            </p>
          </div>
        </div>

        {/* Статистика */}
        <StatsGrid stats={MOCK_STATS} />

        {/* График доходов и заявки */}
        <div className="">
          <RevenueChart stats={MOCK_STATS} />
        </div>
        <div className="flex w-100 gap-1">
          {tabs.map((tab) => (
            <TabButtons
              key={tab.id}
              theme="gray"
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className="flex-shrink-0 whitespace-nowrap"
            >
              {tab.label}
            </TabButtons>
          ))}
        </div>
        {activeTab == "users" ? <AdminUserSearch /> : <AdminProjectSearch />}
      </main>
    </div>
  );
}

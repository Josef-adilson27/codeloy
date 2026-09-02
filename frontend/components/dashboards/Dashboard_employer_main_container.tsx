// app/employer/page.tsx
"use client";

// app/employer/page.tsx
"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import {
  Users,
  Briefcase,
  MessageCircle,
  Eye,
  Filter,
  FolderGit2,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Award,
  Clock,
  Building2,
  MapPin,
  Star,
  Calendar,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { User } from "@/types/user";
import { PrimaryButton } from "../ui/PrimaryButton";
import { Loader } from "../common/Loader";
import { UserCard } from "../common/cards/filterList/UserCard";
import { UserSearchFilters } from "../filter_searching/UserSearchFilters";
import { ProjectSearchFilters } from "../filter_searching/projectFilters/ProjectSearchFilters";

// ============================================
// СТАТИСТИКА
// ============================================
const EmployerStats = () => {
  const { users, totalUsers } = useSearc();

  const stats = useMemo(
    () => [
      {
        label: "Доступно разработчиков",
        value: 0,
        icon: Users,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        trend: "+12%",
      },
      {
        label: "Активных вакансий",
        value: 5,
        icon: Briefcase,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        trend: "+3",
      },
      {
        label: "Приглашений отправлено",
        value: 18,
        icon: MessageCircle,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        trend: "+8",
      },
      {
        label: "Просмотров профилей",
        value: 142,
        icon: Eye,
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        trend: "+23%",
      },
    ],
    [users],
  );

  return (
    <div className="flex flex-wrap  gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className=" flex-1  group relative bg-gray-800/30 border border-gray-700/30 rounded-2xl p-5 hover:border-gray-600/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
              </div>
            </div>
            <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              {stat.trend}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent group-hover:via-blue-500/50 transition-all duration-300" />
        </div>
      ))}
    </div>
  );
};

// ============================================
// ХЕДЕР С ПОИСКОМ
// ============================================
const SearchHeader = () => {
  const { activeTab, setActiveTab, projects, users, isLoading } = useSearch();

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-400" />
            Поиск специалистов
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {isLoading
              ? "Загрузка..."
              : `Найдено ${users.length} разработчиков`}
          </p>
        </div>
      </div>

      {/* Табы */}
      <div className="flex flex-wrap items-center gap-2 ">
        <div className="flex justify-between gap-1 lg:w-[400px] bg-gray-800/30 border border-gray-700/30 rounded-xl p-1">
          <PrimaryButton
            onClick={() => setActiveTab("users")}
            variant={activeTab === "users" ? "primary" : "transparent"}
            className=" flex-1 py-2 text-sm"
          >
            <Users className="w-4 h-4" />
            Разработчики
            <span className="ml-1.5 px-2 py-0.5 text-xs bg-white/10 rounded-full">
              {users.length}
            </span>
          </PrimaryButton>

          <PrimaryButton
            onClick={() => setActiveTab("projects")}
            variant={activeTab === "projects" ? "primary" : "transparent"}
            className=" flex-1 py-2 text-sm"
          >
            <FolderGit2 className="w-4 h-4" />
            Проекты
            <span className="ml-1.5 px-2 py-0.5 text-xs bg-white/10 rounded-full">
              {projects.length}
            </span>
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

// ============================================
// СПИСОК РАЗРАБОТЧИКОВ
// ============================================

const DevelopersList = () => {
  const { users, usersLoading, totalUsers } = useSearch();

  if (usersLoading) {
    return <Loader />;
  }

  if (!users || users.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 mx-auto mb-4 bg-gray-800/30 rounded-full flex items-center justify-center">
          <Users className="w-10 h-10 text-gray-600" />
        </div>
        <h3 className="text-white font-medium text-lg">Ничего не найдено</h3>
        <p className="text-gray-500 text-sm mt-1">
          Попробуйте изменить параметры поиска или сбросить фильтры
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {users.map((developer: User) => (
        <Link
          key={developer.id}
          href={`profile/search/user/${developer.id}`}
          className="block transition-transform duration-200 hover:-translate-y-0.5"
        >
          <UserCard user={developer} />
        </Link>
      ))}
    </div>
  );
};

// ============================================
// ОСНОВНОЙ КОМПОНЕНТ
// ============================================
export default function DashboardEmployerMainContainer() {
  const { activeTab } = useSearch();

  return (
    <div className="min-h-screen  text-gray-200 py-6 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto space-y-6">
        {/* Статистика */}
        <EmployerStats />

        {/* Хедер с поиском */}
        <SearchHeader />

        {/* Основной контент */}
        <div className="flex flex-col lg:flex-row gap-6">
   
        
          {/* Список результатов */}
          <div className="flex-1 min-w-0">
            <div className="  border-gray-700/20 rounded-2xl">
              <DevelopersList />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

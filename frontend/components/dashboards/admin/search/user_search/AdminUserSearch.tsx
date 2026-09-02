// components/admin/AdminUserSearch.tsx
"use client";

import {
  getRoleColor,
  getRoleText,
  getUserStatusColor,
  getUserStatusText,
} from "@/helpers/helpers";
import { User, UserStatus } from "@/types/user";
import { useEffect, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiFilter,
  FiLoader,
  FiStar,
  FiUsers,
} from "react-icons/fi";
import { SearchBar } from "../SearchBar";
import Image from "next/image";
import { useGetUsersByFilters } from "@/api/user/user.hooks";
import { RoleFilter } from "./RoleFilter";
import { TechFilter } from "./TechFilter";
import { UserStatusFilter } from "./UserStatusFilter";
import { useDebounce } from "@/hooks/data/useDebounce";

// ============================================
// ТИПЫ (для моков)
// ============================================

type UserRole = "DEVELOPER" | "TEAMLEAD" | "MENTOR" | "ADMIN";

export const AdminUserSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<string | undefined>(
    undefined,
  );
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [isFiltersOpen, setIsFiltersOpen] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 10;

  const debouncedSearch = useDebounce(searchQuery, 500);

  // ============================================
  // ЗАПРОС ДАННЫХ
  // ============================================

  const { data, isLoading, error, refetch } = useGetUsersByFilters({
    search: debouncedSearch || undefined,
    role: selectedRole as UserRole,
    tech: selectedTechs,
    page,
    limit,
  });

  // ============================================
  // МЕМОИЗИРОВАННЫЕ ДАННЫЕ
  // ============================================

  const users = data?.users || [];
  const totalUsers = Number(data?.total ?? 0);
  const totalPages = Math.ceil(totalUsers / limit);

  // ============================================
  // СБРОС ФИЛЬТРОВ
  // ============================================

  const clearFilters = () => {
    setSelectedRole(undefined);
    setSelectedStatuses([]);
    setSelectedTechs([]);
    setSearchQuery("");
    setPage(1);
  };

  const hasActiveFilters =
    selectedRole !== undefined ||
    selectedStatuses.length > 0 ||
    selectedTechs.length > 0 ||
    searchQuery.length > 0;

  // ============================================
  // ОБНОВЛЕНИЕ СТРАНИЦЫ ПРИ ИЗМЕНЕНИИ ФИЛЬТРОВ
  // ============================================
  useEffect(() => {
    setPage(1);
  }, [selectedRole, selectedStatuses, selectedTechs, debouncedSearch]);

  // ============================================
  // РЕНДЕР
  // ============================================

  // Загрузка
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <FiLoader className="w-8 h-8 text-blue-400 animate-spin" />
        <span className="ml-3 text-gray-400">Загрузка пользователей...</span>
      </div>
    );
  }

  // Ошибка
  if (error) {
    return (
      <div className="text-center py-12 text-red-400">
        <p className="text-lg font-medium">Ошибка загрузки</p>
        <p className="text-sm">{error.message}</p>
        <button
          onClick={() => refetch()}
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          Повторить
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      
      {/*============================================
      ЗАГОЛОВОК
      ============================================ */}

      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FiUsers className="w-5 h-5 text-blue-400" />
            Пользователи
          </h2>
          <p className="text-sm text-gray-400">
            Найдено:{" "}
            <span className="text-white font-medium">{totalUsers}</span>{" "}
            пользователей
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-3 py-1.5 text-sm text-gray-400 hover:text-white transition"
            >
              ✕ Сбросить все
            </button>
          )}
          <button
            onClick={() => refetch()}
            className="px-3 py-1.5 text-sm text-gray-400 hover:text-white transition"
          >
            🔄 Обновить
          </button>
        </div>
      </div>

      {/* ============================================
      ПОИСК И ФИЛЬТРЫ
      ============================================ */}
      <div className="flex flex-col md:flex-row gap-3">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery("")}
        />
        <button
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          className="px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-400 hover:text-white flex items-center gap-2 transition"
        >
          <FiFilter className="w-4 h-4" />
          Фильтры
          {hasActiveFilters && (
            <span className="px-1.5 py-0.5 text-xs bg-blue-500/20 text-blue-400 rounded-full">
              {selectedRole
                ? 1
                : 0 + selectedStatuses.length + selectedTechs.length}
            </span>
          )}
        </button>
      </div>

      {/* ============================================
      ПАНЕЛЬ ФИЛЬТРОВ
      ============================================ */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isFiltersOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-3 bg-gray-800/20 border border-gray-700/30 rounded-xl p-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-400">Статус</label>
            <UserStatusFilter
              selected={selectedStatuses}
              onChange={setSelectedStatuses}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-400">Роли</label>
            <RoleFilter
              selectedRole={selectedRole}
              onChange={setSelectedRole}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-400">
              Технологии
            </label>
            <TechFilter selected={selectedTechs} onChange={setSelectedTechs} />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-gray-700/30">
            <button
              onClick={clearFilters}
              className="px-3 py-1.5 text-sm text-gray-400 hover:text-white transition"
            >
              Сбросить все
            </button>
          </div>
        </div>
      </div>

      {/* ============================================
      ТАБЛИЦА ПОЛЬЗОВАТЕЛЕЙ
      ============================================ */}
      {users.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <FiUsers className="w-12 h-12 mx-auto mb-3 text-gray-600" />
          <p className="text-lg font-medium">Пользователи не найдены</p>
          <p className="text-sm">
            Попробуйте изменить параметры поиска или фильтры
          </p>
        </div>
      ) : (
        <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-900/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Пользователь
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    Роль
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                    Статус
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Проектов
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Рейтинг
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden xl:table-cell">
                    Присоединился
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700/30">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-800/30 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Image
                          width={100}
                          height={100}
                          alt="avatar"
                          src={user.avatar || "/default-avatar.png"}
                          className="w-8 h-8 rounded-full object-cover"
                          unoptimized
                        />
                        <div>
                          <p className="text-sm text-white">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${getRoleColor(user.role)}`}
                      >
                        {getRoleText(user.role)}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${getUserStatusColor(user.status)}`}
                      >
                        {getUserStatusText(user.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell text-sm text-gray-300">
                      {user.completedProjectsCount || 0}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <FiStar className="w-3.5 h-3.5 text-yellow-400" />
                        <span className="text-sm text-gray-300">
                          {user.rating || 0}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden xl:table-cell text-sm text-gray-500">
                      {user.joinedAt
                        ? new Date(user.joinedAt).toLocaleDateString("ru-RU")
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-gray-500 hover:text-white transition p-1">
                        <FiEye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ============================================
          ПАГИНАЦИЯ
          ============================================ */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700/30">
              <div className="text-sm text-gray-500">
                {users.length > 0 && (
                  <>
                    Показано {users.length} из {totalUsers}
                  </>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (page <= 3) {
                    pageNum = i + 1;
                  } else if (page >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = page - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`px-3 py-1 rounded-lg text-sm transition ${
                        page === pageNum
                          ? "bg-blue-600 text-white"
                          : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

"use client";

import { useEffect, useMemo, useState } from "react";
import { FiUsers } from "react-icons/fi";
import type { User } from "@/api/auth/types";
import { useGetUsersByFilters } from "@/api/user/user.hooks";
import { ErrorDisplay } from "../common/ErrorDisplay";
import { UserCard } from "../common/cards/filterList/UserCard";

import UsersRatingPageGrid from "../skeletons/UsersRatingPageGrid";
import { Pagination } from "../ui/Pagination";
import UserProfileLink from "../ui/UserProfileLink";
import { RatingsFiltersBar } from "./RatingsFiltersBar";
import {
  DEVELOPER_ROLE_FILTERS,
  matchesDeveloperRole,
  RATING_TABS,
  type DeveloperLevelFilter,
  type DeveloperSpecialtyRole,
  type RatingsSortBy,
  type RatingsTabRole,
} from "./types";
import { usePagination } from "@/hooks/usePagination";

interface RatingsUsersListProps {
  activeTab: RatingsTabRole;
}

const ITEMS_PER_PAGE = 10;
const FETCH_BATCH_LIMIT = 100;

export const RatingsUsersList = ({ activeTab }: RatingsUsersListProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [developerRole, setDeveloperRole] =
    useState<DeveloperSpecialtyRole>("ALL");
  const [levelFilter, setLevelFilter] = useState<DeveloperLevelFilter>("ALL");
  const [sortBy, setSortBy] = useState<RatingsSortBy>("rating");

  const {
    page,
    limit,
    totalPages,
    setTotalItems,
    goToPage,
    resetPage,
  } = usePagination({ initialPage: 1, initialLimit: ITEMS_PER_PAGE });

  const { data, isLoading, isFetching, isError, refetch } =
    useGetUsersByFilters("users", { role: activeTab }, 1, FETCH_BATCH_LIMIT);

  const allUsersForRole = useMemo<User[]>(() => {
    const list = data?.users ?? [];
    return list.filter((u) => u.role === activeTab);
  }, [data?.users, activeTab]);

  // Глобальное место каждого участника в рейтинге выбранной вкладки
  const globalRankMap = useMemo(() => {
    const sortedByRating = [...allUsersForRole].sort(
      (a, b) => Number(b.rating ?? 0) - Number(a.rating ?? 0),
    );
    const map = new Map<string, number>();
    sortedByRating.forEach((user, index) => {
      map.set(user.id, index + 1);
    });
    return map;
  }, [allUsersForRole]);

  // Счётчики по ролям разработчиков на клиентском уровне
  const roleCounts = useMemo(() => {
    const counts = {} as Record<DeveloperSpecialtyRole, number>;
    for (const opt of DEVELOPER_ROLE_FILTERS) {
      counts[opt.value] =
        opt.value === "ALL"
          ? allUsersForRole.length
          : allUsersForRole.filter((u) => matchesDeveloperRole(u, opt.value))
              .length;
    }
    return counts;
  }, [allUsersForRole]);

  // Клиентская фильтрация и сортировка
  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = allUsersForRole.filter((user) => {
      if (
        activeTab === "DEVELOPER" &&
        !matchesDeveloperRole(user, developerRole)
      ) {
        return false;
      }

      if (levelFilter !== "ALL") {
        const userLevel = (user.level || "").toUpperCase();
        if (levelFilter === "LEAD") {
          if (userLevel !== "LEAD" && userLevel !== "ARCHTECT") return false;
        } else if (userLevel !== levelFilter) {
          return false;
        }
      }

      if (query) {
        const stackText = Array.isArray(user.techStack)
          ? user.techStack.join(" ").toLowerCase()
          : "";
        const haystack = [
          user.name,
          user.specialization,
          user.location,
          stackText,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "projects") {
        return (
          Number(b.completedProjectsCount ?? 0) -
          Number(a.completedProjectsCount ?? 0)
        );
      }
      if (sortBy === "experience") {
        return Number(b.experience ?? 0) - Number(a.experience ?? 0);
      }
      return Number(b.rating ?? 0) - Number(a.rating ?? 0);
    });
  }, [
    allUsersForRole,
    activeTab,
    developerRole,
    levelFilter,
    searchQuery,
    sortBy,
  ]);

  // Синхронизация пагинации с отфильтрованным списком
  useEffect(() => {
    setTotalItems(filteredUsers.length);
  }, [filteredUsers.length, setTotalItems]);

  // Сброс фильтров и страницы при смене вкладки
  useEffect(() => {
    setSearchQuery("");
    setDeveloperRole("ALL");
    setLevelFilter("ALL");
    setSortBy("rating");
    resetPage();
  }, [activeTab, resetPage]);

  // Сброс на первую страницу при изменении клиентских фильтров
  useEffect(() => {
    resetPage();
  }, [searchQuery, developerRole, levelFilter, sortBy, resetPage]);

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredUsers.slice(start, start + limit);
  }, [filteredUsers, page, limit]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    (activeTab === "DEVELOPER" && developerRole !== "ALL") ||
    levelFilter !== "ALL" ||
    sortBy !== "rating";

  const handleResetFilters = () => {
    setSearchQuery("");
    setDeveloperRole("ALL");
    setLevelFilter("ALL");
    setSortBy("rating");
  };

  if (isLoading && !data) {
    return <UsersRatingPageGrid count={6} />;
  }

  if (isError) {
    return (
      <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-8 flex justify-center">
        <ErrorDisplay onRetry={refetch} />
      </div>
    );
  }

  const currentTabMeta =
    RATING_TABS.find((t) => t.id === activeTab) ?? RATING_TABS[0];

  return (
    <div className="space-y-5">
      <RatingsFiltersBar
        activeTab={activeTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        developerRole={developerRole}
        onDeveloperRoleChange={setDeveloperRole}
        roleCounts={roleCounts}
        levelFilter={levelFilter}
        onLevelChange={setLevelFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {filteredUsers.length === 0 ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 sm:p-12 text-center space-y-3">
          <FiUsers className="w-10 h-10 text-gray-600 mx-auto" />
          <div className="space-y-1">
            <p className="text-base font-semibold text-white">
              {hasActiveFilters
                ? "По выбранным фильтрам никого не найдено"
                : currentTabMeta.emptyLabel}
            </p>
            <p className="text-sm text-gray-500">
              {hasActiveFilters
                ? "Попробуйте выбрать другую роль, уровень или очистить поиск"
                : "Когда участники появятся на платформе, они отобразятся в рейтинге"}
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Сбросить фильтры
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3 px-1">
            <p className="text-xs sm:text-sm text-gray-400 tabular-nums">
              Найдено:{" "}
              <span className="text-white font-medium">
                {filteredUsers.length}
              </span>
              {allUsersForRole.length !== filteredUsers.length && (
                <span className="text-gray-500">
                  {" "}
                  из {allUsersForRole.length}
                </span>
              )}
            </p>
            {isFetching && (
              <span className="text-xs text-gray-400">Обновление...</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paginatedUsers.map((user) => (
              <UserProfileLink key={user.id} userId={user.id}>
                <UserCard user={user} rank={globalRankMap.get(user.id)} />
              </UserProfileLink>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2.5 pt-2">
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={goToPage}
              disabled={isFetching}
            />
            <p className="text-xs text-gray-500 tabular-nums">
              Показано {paginatedUsers.length} из {filteredUsers.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

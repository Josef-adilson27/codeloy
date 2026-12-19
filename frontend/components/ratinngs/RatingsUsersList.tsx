"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FiAward, FiUsers } from "react-icons/fi";
import type { GetFilteredUsers } from "@/api/user/types";
import { useGetUsersByFilters } from "@/api/user/user.hooks";
import { useDebounce } from "@/hooks/data/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import { ErrorDisplay } from "../common/ErrorDisplay";
import UsersRatingPageSkeleton from "../skeletons/UsersRatingPageSkeleton";
import { Pagination } from "../ui/Pagination";
import UserProfileLink from "../ui/UserProfileLink";
import { RatingPodiumCard } from "../search/lists/RatingPodiumCard";
import { UserCard } from "../search/lists/UserCard";
import { RatingsFiltersBar } from "./RatingsFiltersBar";
import {
  RATING_TABS,
  type DeveloperLevelFilter,
  type RatingsMinExperience,
  type RatingsSortBy,
  type RatingsSortOrder,
  type RatingsTabRole,
} from "./types";

interface RatingsUsersListProps {
  activeTab: RatingsTabRole;
}

const ITEMS_PER_PAGE = 10;

export const RatingsUsersList = ({ activeTab }: RatingsUsersListProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const [levelFilter, setLevelFilter] = useState<DeveloperLevelFilter>("ALL");
  const [sortBy, setSortBy] = useState<RatingsSortBy>("rating");
  const [sortOrder, setSortOrder] = useState<RatingsSortOrder>("desc");
  const [minExperience, setMinExperience] = useState<RatingsMinExperience>("0");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);

  const debouncedSearch = useDebounce(searchQuery.trim(), 350);

  const { page, totalPages, setTotalItems, goToPage, resetPage } =
    usePagination({ initialPage: 1, initialLimit: ITEMS_PER_PAGE });

  const backendFilters = useMemo<GetFilteredUsers>(
    () => ({
      role: activeTab,
      search: debouncedSearch || undefined,
      level: levelFilter === "ALL" ? undefined : levelFilter,
      tech: selectedTechs.length > 0 ? selectedTechs : undefined,
      sortBy,
      sortOrder,
      onlyAvailable: onlyAvailable ? true : undefined,
      minExperience:
        Number(minExperience) > 0 ? Number(minExperience) : undefined,
    }),
    [
      activeTab,
      debouncedSearch,
      levelFilter,
      selectedTechs,
      sortBy,
      sortOrder,
      onlyAvailable,
      minExperience,
    ],
  );

  const { data, isLoading, isFetching, isError, refetch } =
    useGetUsersByFilters("users", backendFilters, page, ITEMS_PER_PAGE);

  const users = data?.users ?? [];
  const totalCount = data?.total ?? 0;
  const roleTotal = data?.roleTotal ?? totalCount;
  const specialtyCounts = data?.specialtyCounts;
  const myTabRank = data?.myTabRank ?? null;
  const myRating = data?.myRating ?? null;

  // Синхронизация пагинации с ответом бэкенда
  useEffect(() => {
    setTotalItems(totalCount);
  }, [totalCount, setTotalItems]);

  // Защита от выхода за пределы страниц после фильтрации на сервере
  useEffect(() => {
    if (data?.totalPages && data.totalPages > 0 && page > data.totalPages) {
      goToPage(data.totalPages);
    }
  }, [data?.totalPages, page, goToPage]);

  // Сброс фильтров и страницы при смене вкладки роли
  useEffect(() => {
    setSearchQuery("");

    setLevelFilter("ALL");
    setSortBy("rating");
    setSortOrder("desc");
    setMinExperience("0");
    setOnlyAvailable(false);
    setSelectedTechs([]);
    resetPage();
  }, [activeTab, resetPage]);

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      resetPage();
    },
    [resetPage],
  );

  const handleLevelChange = useCallback(
    (level: DeveloperLevelFilter) => {
      setLevelFilter(level);
      resetPage();
    },
    [resetPage],
  );

  const handleSortChange = useCallback(
    (sort: RatingsSortBy) => {
      setSortBy(sort);
      resetPage();
    },
    [resetPage],
  );

  const handleSortOrderToggle = useCallback(() => {
    setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
    resetPage();
  }, [resetPage]);

  const handleMinExperienceChange = useCallback(
    (value: RatingsMinExperience) => {
      setMinExperience(value);
      resetPage();
    },
    [resetPage],
  );

  const handleToggleOnlyAvailable = useCallback(() => {
    setOnlyAvailable((prev) => !prev);
    resetPage();
  }, [resetPage]);

  const handleToggleTech = useCallback(
    (tech: string) => {
      setSelectedTechs((prev) =>
        prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech],
      );
      resetPage();
    },
    [resetPage],
  );

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    levelFilter !== "ALL" ||
    sortBy !== "rating" ||
    sortOrder !== "desc" ||
    minExperience !== "0" ||
    onlyAvailable ||
    selectedTechs.length > 0;

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");

    setLevelFilter("ALL");
    setSortBy("rating");
    setSortOrder("desc");
    setMinExperience("0");
    setOnlyAvailable(false);
    setSelectedTechs([]);
    resetPage();
  }, [resetPage]);

  if (isLoading && !data) {
    return <UsersRatingPageSkeleton count={6} showFilters />;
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

  const showPodium =
    page === 1 &&
    !hasActiveFilters &&
    sortBy === "rating" &&
    sortOrder === "desc" &&
    users.length >= 3;

  const podiumUsers = showPodium ? users.slice(0, 3) : [];
  const listUsers = showPodium ? users.slice(3) : users;

  return (
    <div className="space-y-5">
      <RatingsFiltersBar
        activeTab={activeTab}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        levelFilter={levelFilter}
        onLevelChange={handleLevelChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        sortOrder={sortOrder}
        onSortOrderToggle={handleSortOrderToggle}
        minExperience={minExperience}
        onMinExperienceChange={handleMinExperienceChange}
        onlyAvailable={onlyAvailable}
        onToggleOnlyAvailable={handleToggleOnlyAvailable}
        selectedTechs={selectedTechs}
        onToggleTech={handleToggleTech}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
        totalItems={totalCount}
      />

      {users.length === 0 ? (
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
                ? "Попробуйте выбрать другую роль, уровень, стек или очистить поиск"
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
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs sm:text-sm text-gray-400 tabular-nums">
                Найдено:{" "}
                <span className="text-white font-medium">{totalCount}</span>
                {roleTotal !== totalCount && (
                  <span className="text-gray-500"> из {roleTotal}</span>
                )}
              </p>

              {typeof myTabRank === "number" && myTabRank > 0 && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 text-xs font-medium text-blue-300 tabular-nums">
                  <FiAward className="w-3.5 h-3.5 shrink-0" />
                  <span>Ваше место: #{myTabRank}</span>
                  {typeof myRating === "number" && (
                    <span className="text-blue-200/80">· {myRating} ★</span>
                  )}
                </span>
              )}
            </div>

            {isFetching && (
              <span className="text-xs text-gray-400">Обновление...</span>
            )}
          </div>

          <div
            className={`space-y-4 transition-opacity duration-200 ${
              isFetching ? "opacity-65 pointer-events-none" : ""
            }`}
          >
            {showPodium && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {podiumUsers.map((user, idx) => (
                  <UserProfileLink key={user.id} userId={user.id}>
                    <RatingPodiumCard
                      user={user}
                      rank={user.rank ?? idx + 1}
                      sortBy={sortBy}
                    />
                  </UserProfileLink>
                ))}
              </div>
            )}

            {listUsers.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {listUsers.map((user) => (
                  <UserProfileLink key={user.id} userId={user.id}>
                    <UserCard user={user} rank={user.rank ?? undefined} />
                  </UserProfileLink>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col items-center gap-2.5 pt-2">
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={goToPage}
              disabled={isFetching}
            />
            <p className="text-xs text-gray-500 tabular-nums">
              Показано {users.length} из {totalCount}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

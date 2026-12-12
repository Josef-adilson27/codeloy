"use client";

import { memo } from "react";
import { FiAward, FiStar, FiUsers } from "react-icons/fi";
import EmptyState from "../EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { User } from "@/api/auth/types";
import { UserSortBy } from "@/api/user/types";
import UserProfileLink from "@/components/ui/UserProfileLink";
import { UserCard } from "./UserCard";
import { RatingPodiumCard } from "./RatingPodiumCard";

interface UsersSearchingListProps {
  users: User[];
  total?: number;
  isFetching?: boolean;
  clearAllFilters: () => void;
  page: number;
  limit: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  sortBy: UserSortBy;
  onSortChange: (sortBy: UserSortBy) => void;
  myRank?: number | null;
  myRating?: number | null;
  disabled?: boolean;
}

const SORT_TABS: { value: UserSortBy; label: string }[] = [
  { value: "rating", label: "По рейтингу" },
  { value: "projects", label: "По проектам" },
  { value: "experience", label: "По опыту" },
];

export const UsersSearchingList = memo(
  ({
    users,
    total,
    isFetching = false,
    clearAllFilters,
    page,
    limit,
    totalPages,
    onPageChange,
    sortBy,
    onSortChange,
    myRank,
    myRating,
  }: UsersSearchingListProps) => {
    const showPodium = page === 1 && users.length >= 3;
    const podiumUsers = showPodium ? users.slice(0, 3) : [];
    const listUsers = showPodium ? users.slice(3) : users;
    const listOffset = showPodium ? 4 : (page - 1) * limit + 1;

    return (
      <div className="space-y-4">
        {/* Шапка рейтинга и сортировка */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-lg font-semibold text-white">
              Найдено специалистов: {total ?? users.length}
            </h2>
            {typeof myRank === "number" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-400/30 text-xs font-medium text-blue-200 tabular-nums">
                <FiAward className="w-3.5 h-3.5 text-yellow-300 shrink-0" />
                Ваше место: #{myRank}
                {typeof myRating === "number" && (
                  <span className="inline-flex items-center gap-0.5 text-amber-300 ml-1">
                    <FiStar className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {myRating}
                  </span>
                )}
              </span>
            )}
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--card-primary)] border border-[var(--border-card)] self-start sm:self-auto"
            role="tablist"
            aria-label="Сортировка рейтинга"
          >
            {SORT_TABS.map((tab) => {
              const active = sortBy === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    if (!active) onSortChange(tab.value);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {users.length === 0 ? (
          <EmptyState
            icon={<FiUsers className="w-10 h-10" />}
            title="Пользователи не найдены"
            description="Попробуйте изменить параметры поиска"
            onClear={clearAllFilters}
          />
        ) : (
          <div
            className={`space-y-4 transition-opacity duration-200 ${
              isFetching ? "opacity-60 pointer-events-none" : ""
            }`}
          >
            {showPodium && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {podiumUsers.map((user, index) => (
                  <UserProfileLink key={user.id} userId={user.id}>
                    <RatingPodiumCard
                      user={user}
                      rank={index + 1}
                      sortBy={sortBy}
                    />
                  </UserProfileLink>
                ))}
              </div>
            )}

            {listUsers.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {listUsers.map((user, index) => (
                  <UserProfileLink key={user.id} userId={user.id}>
                    <UserCard user={user} rank={listOffset + index} />
                  </UserProfileLink>
                ))}
              </div>
            )}

            <div className="flex justify-center">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={onPageChange}
                disabled={isFetching}
              />
            </div>
          </div>
        )}
      </div>
    );
  },
);

UsersSearchingList.displayName = "UsersSearchingList";

export default UsersSearchingList;

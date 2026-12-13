"use client";

import { memo } from "react";
import { FiAward, FiStar, FiUsers } from "react-icons/fi";
import { LuShieldCheck } from "react-icons/lu";
import EmptyState from "../EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { User } from "@/api/auth/types";
import { UserSortBy } from "@/api/user/types";
import UserProfileLink from "@/components/ui/UserProfileLink";
import { UserCard } from "./UserCard";
import { RatingPodiumCard } from "./RatingPodiumCard";
import { AdminCard } from "./AdminCard";

interface UsersSearchingListProps {
  users: User[];
  admins?: User[];
  isAdminsLoading?: boolean;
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
    admins = [],
    isAdminsLoading = false,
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
    return (
      <div className="space-y-6">
        <div className="space-y-4">
          {/* Шапка рейтинга и сортировка */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-lg font-semibold text-white">
                Найдено специалистов: {total ?? users.length}
              </h2>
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
              {users.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {users.map((user, index) => (
                    <UserProfileLink key={user.id} userId={user.id}>
                      <UserCard user={user} rank={1 + index} />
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

        {(isAdminsLoading || admins.length > 0) && (
          <section
            aria-labelledby="search-admins-heading"
            className="pt-6 border-t border-white/[0.08] space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
              <div className="flex items-center gap-2">
                <LuShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                <h2
                  id="search-admins-heading"
                  className="text-lg font-semibold text-white"
                >
                  Администраторы
                </h2>
                {admins.length > 0 && (
                  <span className="text-sm text-gray-400 tabular-nums">
                    ({admins.length})
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-gray-400">
                Напишите администратору напрямую по вопросам платформы или
                модерации
              </p>
            </div>

            {isAdminsLoading && admins.length === 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {[0, 1].map((item) => (
                  <div
                    key={item}
                    className="h-[78px] rounded-xl bg-[var(--card-primary)] border border-[var(--border-card)] animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {admins.map((admin) => (
                  <AdminCard key={admin.id} admin={admin} />
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    );
  },
);

UsersSearchingList.displayName = "UsersSearchingList";

export default UsersSearchingList;

"use client";

import { memo } from "react";
import { FiUsers } from "react-icons/fi";
import EmptyState from "../EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { User } from "@/api/auth/types";
import UserProfileLink from "@/components/ui/UserProfileLink";
import { UserCard } from "./UserCard";

interface UsersSearchingListProps {
  users: User[];
  total?: number;
  isFetching?: boolean;
  clearAllFilters: () => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export const UsersSearchingList = memo(
  ({
    users,
    total,
    isFetching = false,
    clearAllFilters,
    page,
    totalPages,
    onPageChange,
  }: UsersSearchingListProps) => {
    if (users.length === 0) {
      return (
        <EmptyState
          icon={<FiUsers className="w-10 h-10" />}
          title="Пользователи не найдены"
          description="Попробуйте изменить параметры поиска"
          onClear={clearAllFilters}
        />
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            Найдено пользователей: {total ?? users.length}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {users.map((user) => (
            <UserProfileLink key={user.id} userId={user.id}>
              <UserCard user={user} />
            </UserProfileLink>
          ))}
        </div>

        <div className="flex justify-center ">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            disabled={isFetching}
          />
        </div>
      </div>
    );
  },
);

UsersSearchingList.displayName = "UsersSearchingList";

export default UsersSearchingList;

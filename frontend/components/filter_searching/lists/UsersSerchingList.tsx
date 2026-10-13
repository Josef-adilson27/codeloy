"use client";
import { UserCard } from "@/components/common/cards/filterList/UserCard";
import EmptyState from "../EmptyState";
import Link from "next/link";
import { LuFolderGit } from "react-icons/lu";
import { usePagination } from "@/components/filter_searching/usePagination";
import { Pagination } from "@/components/filter_searching/Pagination";
import { User } from "@/api/auth/types";
import UserProfileLink from "@/components/common/UserProfileLink";

interface UsersSearchingListProps {
  users: User[];
  isFetching?: boolean;
  clearAllFilters: () => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}
export const UsersSearchingList = ({
  users,
  isFetching = false,
  clearAllFilters,
  page,
  totalPages,
  onPageChange,
}: UsersSearchingListProps) => {
  if (users.length === 0) {
    return (
      <EmptyState
        icon={<LuFolderGit className="w-10 h-10" />}
        title="Проекты не найдены"
        description="Попробуйте изменить параметры поиска"
        onClear={clearAllFilters}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">
          Найдено пользователей: {users.length}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map((user) => (
          <UserProfileLink key={user.id} userId={user.id}>
            <UserCard key={user.id} user={user} />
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
};

export default UsersSearchingList;

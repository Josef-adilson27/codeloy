"use client";
import { UserCard } from "@/components/common/cards/filterList/UserCard";
import EmptyState from "../EmptyState";
import Link from "next/link";
import { LuFolderGit } from "react-icons/lu";
import { usePagination } from "@/hooks/usePagination";
import { Pagination } from "@/components/common/Pagination";
import { User } from "@/api/auth/types";

interface UsersSearchingListProps {
  users: User[];
  isFetching?: boolean;
  clearAllFilters: () => void;
}
export const UsersSearchingList = ({
  users,
  isFetching = false,
  clearAllFilters,
}: UsersSearchingListProps) => {

  const {
    currentItems,
    currentPage,
    totalPages,
    totalItems,
    goToPage,
    nextPage,
    prevPage,
    hasNextPage,
    hasPrevPage,
  } = usePagination({
    items: users,
    itemsPerPage: 1,
  });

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
          Найдено пользователей: {totalItems}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map((user) => (
          <Link key={user.id} href={`search/user/${user.id}`}>
            <UserCard key={user.id} user={user} />
          </Link>
        ))}
      </div>

      <div className="flex justify-center ">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
          totalItems={totalItems}
          itemsPerPage={1}
          className="pt-4"
        />
      </div>
    </div>
  );
};

export default UsersSearchingList;

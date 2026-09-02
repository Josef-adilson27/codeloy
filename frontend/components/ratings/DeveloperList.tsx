"use client"
import { useGetUsersByFilters } from "@/api/user/user.hooks";
import React, { useState } from "react";
import { UserCard } from "../common/cards/filterList/UserCard";
import { User } from "@/types/user";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const DeveloperList = () => {
 const [page, setPage] = useState(1);
  const limit = 5;

  const { data, isLoading, isFetching } = useGetUsersByFilters(
    { role: "DEVELOPER" },
    page,
    limit
  );

  const users = data?.users || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(+total / limit);


  if (isLoading) {
    return (
      <div className="p-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent" />
        <p className="mt-2 text-gray-400">Загрузка...</p>
      </div>
    );
  }

  if (users.length === 0) {
    return <div className="p-8 text-center text-gray-400">Нет тимлидов</div>;
  }

  return (
    <div className="space-y-4">
      {/* Список */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map((user: User) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      {/* Индикатор обновления */}
      {isFetching && (
        <div className="text-center text-sm text-gray-400 animate-pulse">
          Обновление...
        </div>
      )}

      {/* Пагинация */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1 || isFetching} // ✅ Блокируем при загрузке
            className="p-2 rounded-lg bg-gray-800/50 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-700/50 transition"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-sm text-gray-400">
            {page} / {totalPages}
          </span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages || isFetching} // ✅ Блокируем при загрузке
            className="p-2 rounded-lg bg-gray-800/50 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-700/50 transition"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="text-center text-sm text-gray-500">
        Показано {users.length} из {total}
        {isFetching && <span className="ml-2 text-gray-400">(обновление...)</span>}
      </div>
    </div>
  );
};

export default DeveloperList;

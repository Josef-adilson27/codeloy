"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowUpRight,
  FiLock,
  FiRefreshCw,
  FiStar,
  FiTrash2,
  FiUnlock,
  FiUsers,
} from "react-icons/fi";
import type { User, UserRole } from "@/api/auth/types";
import {
  useAdminDeleteUser,
  useAdminToggleUserBlock,
  useAdminUpdateUserRole,
  useAdminUsers,
} from "@/api/admin/admin.hooks";
import type {
  AdminUserSortField,
  AdminUserStatusFilter,
  SortOrder,
} from "@/api/admin/types";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";

import { AdminUsersSkeleton } from "@/components/skeletons/AdminUsersSkeleton";
import { Pagination } from "@/components/ui/Pagination";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useDebounce } from "@/hooks/data/useDebounce";
import { AdminConfirmDialog } from "./AdminConfirmDialog";
import { AdminSearchToolbar } from "./AdminSearchToolbar";
import {
  formatShortDate,
  getLevelLabel,
  getRoleLabel,
  getRoleToneClass,
  getUserStatusMeta,
  ROLE_OPTIONS,
  TECH_STACK_PRESETS,
} from "./constants";
import { usePagination } from "@/hooks/usePagination";
import { TechStackTextList } from "@/components/ui/techStackLists/TechStackTextList";

type ConfirmState =
  | { type: "delete"; user: User }
  | { type: "block"; user: User }
  | null;

const SORT_OPTIONS = [
  { value: "joinedAt:desc", label: "Сначала новые" },
  { value: "joinedAt:asc", label: "Сначала старые" },
  { value: "rating:desc", label: "По рейтингу" },
  { value: "completedProjectsCount:desc", label: "По проектам" },
  { value: "name:asc", label: "По имени (А–Я)" },
];

export const AdminUsersSection = () => {
  const router = useRouter();
  const { user: currentAdmin } = useAppUserData();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 400);
  const [selectedRole, setSelectedRole] = useState<UserRole | undefined>(
    undefined,
  );
  const [selectedStatus, setSelectedStatus] =
    useState<AdminUserStatusFilter>("ALL");
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState("joinedAt:desc");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<ConfirmState>(null);

  const [sortBy, sortOrder] = sortOption.split(":") as [
    AdminUserSortField,
    SortOrder,
  ];

  const { page, limit, totalPages, setTotalItems, goToPage, resetPage } =
    usePagination({ initialPage: 1, initialLimit: 10 });

  const { data, isLoading, isFetching, isError, refetch } = useAdminUsers({
    page,
    limit,
    search: debouncedSearch || undefined,
    role: selectedRole,
    status: selectedStatus,
    tech: selectedTechs.length > 0 ? selectedTechs : undefined,
    sortBy,
    sortOrder,
  });

  const updateRoleMutation = useAdminUpdateUserRole();
  const toggleBlockMutation = useAdminToggleUserBlock();
  const deleteUserMutation = useAdminDeleteUser();

  const users = data?.items ?? [];
  const totalUsers = data?.total ?? 0;

  useEffect(() => {
    if (data?.total !== undefined) {
      setTotalItems(data.total);
    }
  }, [data?.total, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [
    debouncedSearch,
    selectedRole,
    selectedStatus,
    selectedTechs,
    sortOption,
    resetPage,
  ]);

  const activeFilterCount =
    (selectedRole ? 1 : 0) +
    (selectedStatus !== "ALL" ? 1 : 0) +
    selectedTechs.length;

  const resetFilters = () => {
    setSearchInput("");
    setSelectedRole(undefined);
    setSelectedStatus("ALL");
    setSelectedTechs([]);
  };

  const toggleTech = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech)
        ? prev.filter((item) => item !== tech)
        : [...prev, tech],
    );
  };

  const handleConfirm = async () => {
    if (!confirmState) return;
    if (confirmState.type === "delete") {
      await deleteUserMutation.mutateAsync(confirmState.user.id);
    } else {
      await toggleBlockMutation.mutateAsync({
        id: confirmState.user.id,
        block: confirmState.type == "block",
      });
    }
    setConfirmState(null);
  };

  if (isLoading && !data) {
    return <AdminUsersSkeleton rows={6} />;
  }

  if (isError) {
    return (
      <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-8 flex justify-center">
        <ErrorDisplay onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FiUsers className="w-4 h-4 text-sky-400" />
            Управление пользователями
          </h2>
          <p className="text-xs text-gray-500 tabular-nums">
            Найдено:{" "}
            <span className="text-gray-200 font-medium">{totalUsers}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-300 hover:text-white bg-[var(--card-primary)] border border-[var(--border-card)] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
        >
          <FiRefreshCw
            className={`w-3.5 h-3.5 ${isFetching ? "animate-spin" : ""}`}
          />
          Обновить
        </button>
      </div>

      <AdminSearchToolbar
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        searchPlaceholder="Поиск по имени, email, специализации или стеку..."
        sortValue={sortOption}
        sortOptions={SORT_OPTIONS}
        onSortChange={setSortOption}
        isFiltersOpen={isFiltersOpen}
        onToggleFilters={() => setIsFiltersOpen((prev) => !prev)}
        activeFilterCount={activeFilterCount}
        onResetFilters={resetFilters}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-400">Статус аккаунта</p>
            <div className="flex flex-wrap gap-1.5">
              {[
                { value: "ALL", label: "Все" },
                { value: "ACTIVE", label: "Активные" },
                { value: "BLOCKED", label: "Заблокированные" },
              ].map((item) => {
                const isActive = selectedStatus === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() =>
                      setSelectedStatus(item.value as AdminUserStatusFilter)
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-blue-600/20 border-blue-500/40 text-white"
                        : "bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-400">Роль</p>
            <div className="flex flex-wrap gap-1.5">
              {ROLE_OPTIONS.map((role) => {
                const isActive = selectedRole === role.value;
                return (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() =>
                      setSelectedRole(isActive ? undefined : role.value)
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-blue-600/20 border-blue-500/40 text-white"
                        : "bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white"
                    }`}
                  >
                    {role.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-white/[0.06]">
          <p className="text-xs font-medium text-gray-400">Технологии</p>
          <div className="flex flex-wrap gap-1.5">
            {TECH_STACK_PRESETS.map((tech) => {
              const isActive = selectedTechs.includes(tech);
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => toggleTech(tech)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-blue-600/20 border-blue-500/40 text-white"
                      : "bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white"
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>
      </AdminSearchToolbar>

      {users.length === 0 ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-12 text-center space-y-2">
          <FiUsers className="w-10 h-10 text-gray-600 mx-auto" />
          <p className="text-base font-medium text-white">
            Пользователи не найдены
          </p>
          <p className="text-sm text-gray-500">
            Попробуйте изменить запрос поиска или сбросить фильтры
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs font-medium text-gray-500">
                  <th className="px-5 py-3.5">Пользователь</th>
                  <th className="px-4 py-3.5">Роль</th>
                  <th className="px-4 py-3.5">Статус</th>
                  <th className="px-4 py-3.5">Стек</th>
                  <th className="px-4 py-3.5 text-right">Проекты</th>
                  <th className="px-4 py-3.5 text-right">Рейтинг</th>
                  <th className="px-4 py-3.5">Регистрация</th>
                  <th className="px-5 py-3.5 text-right">Управление</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {users.map((item) => {
                  const statusMeta = getUserStatusMeta(item.status);
                  const isSelf = currentAdmin?.id === item.id;
                  return (
                    <tr
                      key={item.id}
                      onClick={() =>
                        router.push(`/profile/search/user/${item.id}`)
                      }
                      className="hover:bg-white/[0.03] transition-colors cursor-pointer group"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <Image
                            width={36}
                            height={36}
                            src={item.avatar || "/default-avatar.png"}
                            alt={item.name}
                            unoptimized
                            className="w-9 h-9 rounded-full object-cover shrink-0 bg-white/[0.05]"
                          />
                          <div className="min-w-0">
                            <Link
                              href={`/profile/search/user/${item.id}`}
                              onClick={(e) => e.stopPropagation()}
                              className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors truncate block"
                            >
                              {item.name}
                              {isSelf && (
                                <span className="ml-1.5 text-xs text-gray-500">
                                  (Вы)
                                </span>
                              )}
                            </Link>
                            <p className="text-xs text-gray-500 truncate">
                              {item.email}
                              <span aria-hidden="true"> · </span>
                              <span>{getLevelLabel(item.level)}</span>
                            </p>
                          </div>
                        </div>
                      </td>

                      <td
                        className="px-4 py-3.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          value={item.role}
                          disabled={isSelf || updateRoleMutation.isPending}
                          aria-label={`Роль для ${item.name}`}
                          onChange={(e) =>
                            updateRoleMutation.mutate({
                              id: item.id,
                              role: e.target.value as UserRole,
                            })
                          }
                          className={`bg-transparent text-xs font-medium focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${getRoleToneClass(item.role)}`}
                        >
                          {ROLE_OPTIONS.map((opt) => (
                            <option
                              key={opt.value}
                              value={opt.value}
                              className="bg-[#16181f] text-gray-200"
                            >
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={`text-xs font-medium whitespace-nowrap ${statusMeta.textClass}`}
                        >
                          {statusMeta.label}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="truncate max-w-[180px]">
                          <TechStackTextList
                            techStack={item.techStack}
                            variant="inline"
                            maxVisible={3}
                            emptyText="Не указан"
                            className="text-gray-400"
                          />
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right text-sm text-gray-300 tabular-nums">
                        {item.completedProjectsCount}
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <span className="inline-flex items-center justify-end gap-1 text-sm text-gray-200 tabular-nums">
                          <FiStar className="w-3.5 h-3.5 text-amber-400" />
                          {item.rating}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-xs text-gray-400 tabular-nums whitespace-nowrap">
                        {formatShortDate(item.joinedAt)}
                      </td>

                      <td
                        className="px-5 py-3.5 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-1">
                          <Link
                            href={`/profile/search/user/${item.id}`}
                            title="Открыть профиль"
                            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                          >
                            <FiArrowUpRight className="w-4 h-4" />
                          </Link>

                          <button
                            type="button"
                            disabled={isSelf}
                            title={
                              item.status == "BLOCKED"
                                ? "Разблокировать пользователя"
                                : "Заблокировать пользователя"
                            }
                            onClick={() =>
                              setConfirmState({ type: "block", user: item })
                            }
                            className={`p-2 rounded-lg transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                              item.status == "BLOCKED"
                                ? "text-emerald-400 hover:bg-emerald-500/10"
                                : "text-amber-400 hover:bg-amber-500/10"
                            }`}
                          >
                            {item.status == "BLOCKED" ? (
                              <FiUnlock className="w-4 h-4" />
                            ) : (
                              <FiLock className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            type="button"
                            disabled={isSelf}
                            title="Удалить пользователя"
                            onClick={() =>
                              setConfirmState({ type: "delete", user: item })
                            }
                            className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Cards */}
          <div className="lg:hidden divide-y divide-white/[0.06]">
            {users.map((item) => {
              const statusMeta = getUserStatusMeta(item.status);
              const isSelf = currentAdmin?.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => router.push(`/profile/search/user/${item.id}`)}
                  className="p-4 space-y-3 hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        width={40}
                        height={40}
                        src={item.avatar || "/default-avatar.png"}
                        alt={item.name}
                        unoptimized
                        className="w-10 h-10 rounded-full object-cover shrink-0 bg-white/[0.05]"
                      />
                      <div className="min-w-0">
                        <Link
                          href={`/profile/search/user/${item.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm font-medium text-white truncate block"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-gray-500 truncate">
                          {item.email}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-medium shrink-0 ${statusMeta.textClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-400 tabular-nums">
                    <span className={getRoleToneClass(item.role)}>
                      {getRoleLabel(item.role)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{getLevelLabel(item.level)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.completedProjectsCount} проектов</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <FiStar className="w-3 h-3 text-amber-400" />
                      {item.rating}
                    </span>
                  </div>

                  <div
                    className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <select
                      value={item.role}
                      disabled={isSelf || updateRoleMutation.isPending}
                      aria-label={`Роль для ${item.name}`}
                      onChange={(e) =>
                        updateRoleMutation.mutate({
                          id: item.id,
                          role: e.target.value as UserRole,
                        })
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-gray-200 cursor-pointer disabled:opacity-40"
                    >
                      {ROLE_OPTIONS.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          className="bg-[#16181f]"
                        >
                          {opt.label}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isSelf}
                        onClick={() =>
                          setConfirmState({ type: "block", user: item })
                        }
                        className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] hover:bg-white/[0.08] text-gray-200 transition-colors cursor-pointer disabled:opacity-40"
                      >
                        {item.status == "BLOCKED"
                          ? "Разблокировать"
                          : "Заблокировать"}
                      </button>
                      <button
                        type="button"
                        disabled={isSelf}
                        aria-label="Удалить пользователя"
                        onClick={() =>
                          setConfirmState({ type: "delete", user: item })
                        }
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer disabled:opacity-40"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Footer */}
          <div className="px-5 py-3.5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500 tabular-nums">
              Показано {users.length} из {totalUsers} пользователей
            </p>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={goToPage}
              disabled={isFetching}
            />
          </div>
        </div>
      )}

      <AdminConfirmDialog
        isOpen={Boolean(confirmState)}
        title={
          confirmState?.type === "delete"
            ? `Удалить пользователя «${confirmState.user.name}»?`
            : confirmState?.user.status === "BLOCKED"
              ? `Разблокировать «${confirmState.user.name}»?`
              : `Заблокировать «${confirmState?.user.name}»?`
        }
        description={
          confirmState?.type === "delete"
            ? "Аккаунт, проекты, статьи и связанные данные пользователя будут удалены безвозвратно."
            : confirmState?.type === "block"
              ? "Пользователь снова сможет входить в систему и работать с проектами."
              : "Сессии пользователя будут завершены, а доступ к платформе ограничен до разблокировки."
        }
        confirmLabel={
          confirmState?.type === "delete"
            ? "Удалить навсегда"
            : confirmState?.type === "block"
              ? "Разблокировать"
              : "Заблокировать"
        }
        variant={confirmState?.type === "delete" ? "danger" : "warn"}
        isPending={
          deleteUserMutation.isPending || toggleBlockMutation.isPending
        }
        onConfirm={handleConfirm}
        onCancel={() => setConfirmState(null)}
      />
    </div>
  );
};

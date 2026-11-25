"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowUpRight,
  FiBriefcase,
  FiRefreshCw,
  FiTrash2,
} from "react-icons/fi";
import type { UserLevel } from "@/api/auth/types";
import {
  useAdminDeleteVacancy,
  useAdminVacancies,
} from "@/api/admin/admin.hooks";
import type {
  AdminVacancyItem,
  AdminVacancySortField,
  SortOrder,
} from "@/api/admin/types";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";

import { AdminUsersSkeleton } from "@/components/skeletons/AdminUsersSkeleton";
import { Pagination } from "@/components/ui/Pagination";
import { useDebounce } from "@/hooks/data/useDebounce";
import { AdminConfirmDialog } from "./AdminConfirmDialog";
import { AdminSearchToolbar } from "./AdminSearchToolbar";
import {
  formatShortDate,
  getLevelLabel,
  getProjectStatusMeta,
  VACANCY_LEVEL_OPTIONS,
} from "./constants";
import { usePagination } from "@/hooks/usePagination";

const SORT_OPTIONS = [
  { value: "createdAt:desc", label: "Сначала новые" },
  { value: "createdAt:asc", label: "Сначала старые" },
  { value: "count:desc", label: "По количеству мест" },
];

export const AdminVacanciesSection = () => {
  const router = useRouter();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 400);
  const [selectedLevel, setSelectedLevel] = useState<
    UserLevel | "LEAD" | "ARCHTECT" | undefined
  >(undefined);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [sortOption, setSortOption] = useState("createdAt:desc");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [vacancyToDelete, setVacancyToDelete] =
    useState<AdminVacancyItem | null>(null);

  const [sortBy, sortOrder] = sortOption.split(":") as [
    AdminVacancySortField,
    SortOrder,
  ];

  const {
    page,
    limit,
    totalPages,
    setTotalItems,
    goToPage,
    resetPage,
  } = usePagination({ initialPage: 1, initialLimit: 10 });

  const { data, isLoading, isFetching, isError, refetch } = useAdminVacancies({
    page,
    limit,
    search: debouncedSearch || undefined,
    level: selectedLevel,
    onlyOpen: onlyOpen ? true : undefined,
    sortBy,
    sortOrder,
  });

  const deleteVacancyMutation = useAdminDeleteVacancy();

  const vacancies = data?.items ?? [];
  const totalVacancies = data?.total ?? 0;

  useEffect(() => {
    if (data?.total !== undefined) {
      setTotalItems(data.total);
    }
  }, [data?.total, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [debouncedSearch, selectedLevel, onlyOpen, sortOption, resetPage]);

  const activeFilterCount = (selectedLevel ? 1 : 0) + (onlyOpen ? 1 : 0);

  const resetFilters = () => {
    setSearchInput("");
    setSelectedLevel(undefined);
    setOnlyOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!vacancyToDelete) return;
    await deleteVacancyMutation.mutateAsync(vacancyToDelete.id);
    setVacancyToDelete(null);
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
            <FiBriefcase className="w-4 h-4 text-amber-400" />
            Открытые роли в проектах
          </h2>
          <p className="text-xs text-gray-500 tabular-nums">
            Найдено:{" "}
            <span className="text-gray-200 font-medium">{totalVacancies}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-300 hover:text-white bg-[var(--card-primary)] border border-[var(--border-card)] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
        >
          <FiRefreshCw className={`w-3.5 h-3.5 ${isFetching ? "animate-spin" : ""}`} />
          Обновить
        </button>
      </div>

      <AdminSearchToolbar
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        searchPlaceholder="Поиск по позиции, проекту, тимлиду или технологиям..."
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
            <p className="text-xs font-medium text-gray-400">Уровень</p>
            <div className="flex flex-wrap gap-1.5">
              {VACANCY_LEVEL_OPTIONS.map((lvl) => {
                const isActive = selectedLevel === lvl.value;
                return (
                  <button
                    key={lvl.value}
                    type="button"
                    onClick={() =>
                      setSelectedLevel(isActive ? undefined : lvl.value)
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-blue-600/20 border-blue-500/40 text-white"
                        : "bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white"
                    }`}
                  >
                    {lvl.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-400">Набор</p>
            <button
              type="button"
              onClick={() => setOnlyOpen((prev) => !prev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyOpen
                  ? "bg-emerald-600/20 border-emerald-500/40 text-emerald-200"
                  : "bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white"
              }`}
            >
              Только с открытыми местами
            </button>
          </div>
        </div>
      </AdminSearchToolbar>

      {vacancies.length === 0 ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-12 text-center space-y-2">
          <FiBriefcase className="w-10 h-10 text-gray-600 mx-auto" />
          <p className="text-base font-medium text-white">Роли не найдены</p>
          <p className="text-sm text-gray-500">
            Попробуйте изменить запрос или параметры фильтрации
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] overflow-hidden">
          <div className="divide-y divide-white/[0.06]">
            {vacancies.map((vacancy) => {
              const projectStatusMeta = getProjectStatusMeta(
                vacancy.projectStatus,
              );
              return (
                <div
                  key={vacancy.id}
                  onClick={() =>
                    router.push(`/profile/search/project/${vacancy.projectId}`)
                  }
                  className="p-4 sm:px-5 hover:bg-white/[0.03] transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <Link
                        href={`/profile/search/project/${vacancy.projectId}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors"
                      >
                        {vacancy.position}
                      </Link>
                      <span className="text-xs text-gray-500">·</span>
                      <span className="text-xs font-medium text-sky-400">
                        {getLevelLabel(vacancy.level)}
                      </span>
                      <span className="text-xs text-gray-500">·</span>
                      <span
                        className={`text-xs font-medium ${
                          vacancy.isOpen ? "text-emerald-400" : "text-gray-500"
                        }`}
                      >
                        {vacancy.isOpen ? "Набор открыт" : "Укомплектовано"}
                      </span>
                    </div>

                    <p className="text-xs text-gray-400 truncate">
                      Проект: {vacancy.projectName}
                      <span aria-hidden="true"> · </span>
                      <span className={projectStatusMeta.textClass}>
                        {projectStatusMeta.label}
                      </span>
                      {vacancy.techStack.length > 0 && (
                        <>
                          <span aria-hidden="true"> · </span>
                          {vacancy.techStack.slice(0, 4).join(", ")}
                        </>
                      )}
                    </p>
                  </div>

                  <div
                    className="flex items-center justify-between sm:justify-end gap-4 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="text-left sm:text-right tabular-nums">
                      <p className="text-sm font-medium text-white">
                        {vacancy.filledCount} / {vacancy.count}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatShortDate(vacancy.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      <Link
                        href={`/profile/search/project/${vacancy.projectId}`}
                        title="Перейти к проекту"
                        className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                      >
                        <FiArrowUpRight className="w-4 h-4" />
                      </Link>

                      <button
                        type="button"
                        title="Удалить вакансию"
                        onClick={() => setVacancyToDelete(vacancy)}
                        className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="px-5 py-3.5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500 tabular-nums">
              Показано {vacancies.length} из {totalVacancies} ролей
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
        isOpen={Boolean(vacancyToDelete)}
        title={`Удалить роль «${vacancyToDelete?.position ?? ""}»?`}
        description="Требуемая роль будет удалена из проекта, и разработчики больше не увидят её в списке открытых позиций."
        confirmLabel="Удалить роль"
        variant="danger"
        isPending={deleteVacancyMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setVacancyToDelete(null)}
      />
    </div>
  );
};

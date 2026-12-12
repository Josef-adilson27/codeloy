"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowUpRight,
  FiExternalLink,
  FiFolder,
  FiGithub,
  FiRefreshCw,
  FiStar,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";

import {
  useAdminDeleteProject,
  useAdminProjects,
  useAdminUpdateProjectStatus,
} from "@/api/admin/admin.hooks";
import type {
  AdminProjectItem,
  AdminProjectSortField,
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
  getProjectStatusMeta,
  getSafeExternalUrl,
  PROJECT_STATUS_OPTIONS,
  TECH_STACK_PRESETS,
} from "./constants";
import { ProjectStatus } from "@/api/project/types";
import { usePagination } from "@/hooks/usePagination";
import { TechStackTextList } from "@/components/ui/techStackLists/TechStackTextList";
import { getAreaLabel } from "@/constants/areas";

const SORT_OPTIONS = [
  { value: "createdAt:desc", label: "Сначала новые" },
  { value: "createdAt:asc", label: "Сначала старые" },
  { value: "rating:desc", label: "По рейтингу" },
  { value: "progress:desc", label: "По прогрессу" },
  { value: "name:asc", label: "По названию (А–Я)" },
];

export const AdminProjectsSection = () => {
  const router = useRouter();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 400);
  const [selectedStatus, setSelectedStatus] = useState<
    ProjectStatus | "ARCHIVED" | undefined
  >(undefined);
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState("createdAt:desc");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] =
    useState<AdminProjectItem | null>(null);

  const [sortBy, sortOrder] = sortOption.split(":") as [
    AdminProjectSortField,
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

  const { data, isLoading, isFetching, isError, refetch } = useAdminProjects({
    page,
    limit,
    search: debouncedSearch || undefined,
    status: selectedStatus,
    tech: selectedTechs.length > 0 ? selectedTechs : undefined,
    sortBy,
    sortOrder,
  });

  const updateStatusMutation = useAdminUpdateProjectStatus();
  const deleteProjectMutation = useAdminDeleteProject();

  const projects = data?.items ?? [];
  const totalProjects = data?.total ?? 0;

  useEffect(() => {
    if (data?.total !== undefined) {
      setTotalItems(data.total);
    }
  }, [data?.total, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [debouncedSearch, selectedStatus, selectedTechs, sortOption, resetPage]);

  const activeFilterCount = (selectedStatus ? 1 : 0) + selectedTechs.length;

  const resetFilters = () => {
    setSearchInput("");
    setSelectedStatus(undefined);
    setSelectedTechs([]);
  };

  const toggleTech = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((item) => item !== tech) : [...prev, tech],
    );
  };

  const handleConfirmDelete = async () => {
    if (!projectToDelete) return;
    await deleteProjectMutation.mutateAsync(projectToDelete.id);
    setProjectToDelete(null);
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
            <FiFolder className="w-4 h-4 text-emerald-400" />
            Управление проектами
          </h2>
          <p className="text-xs text-gray-500 tabular-nums">
            Найдено:{" "}
            <span className="text-gray-200 font-medium">{totalProjects}</span>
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
        searchPlaceholder="Поиск по названию, области, тимлиду или технологиям..."
        sortValue={sortOption}
        sortOptions={SORT_OPTIONS}
        onSortChange={setSortOption}
        isFiltersOpen={isFiltersOpen}
        onToggleFilters={() => setIsFiltersOpen((prev) => !prev)}
        activeFilterCount={activeFilterCount}
        onResetFilters={resetFilters}
      >
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-400">Статус проекта</p>
          <div className="flex flex-wrap gap-1.5">
            {PROJECT_STATUS_OPTIONS.map((status) => {
              const isActive = selectedStatus === status.value;
              return (
                <button
                  key={status.value}
                  type="button"
                  onClick={() =>
                    setSelectedStatus(isActive ? undefined : status.value)
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-blue-600/20 border-blue-500/40 text-white"
                      : "bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white"
                  }`}
                >
                  {status.label}
                </button>
              );
            })}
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

      {projects.length === 0 ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-12 text-center space-y-2">
          <FiFolder className="w-10 h-10 text-gray-600 mx-auto" />
          <p className="text-base font-medium text-white">Проекты не найдены</p>
          <p className="text-sm text-gray-500">
            Попробуйте изменить параметры поиска или сбросить фильтры
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs font-medium text-gray-500">
                  <th className="px-5 py-3.5">Проект</th>
                  <th className="px-4 py-3.5">Тимлид</th>
                  <th className="px-4 py-3.5">Статус</th>
                  <th className="px-4 py-3.5">Прогресс</th>
                  <th className="px-4 py-3.5 text-right">Команда</th>
                  <th className="px-4 py-3.5 text-right">Рейтинг</th>
                  <th className="px-4 py-3.5">Создан</th>
                  <th className="px-5 py-3.5 text-right">Управление</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {projects.map((project) => {
                  const statusMeta = getProjectStatusMeta(project.status);
                  const progressVal = Math.min(
                    100,
                    Math.max(0, Math.round(project.progress)),
                  );
                  return (
                    <tr
                      key={project.id}
                      onClick={() =>
                        router.push(`/profile/search/project/${project.id}`)
                      }
                      className="hover:bg-white/[0.03] transition-colors cursor-pointer group"
                    >
                      <td className="px-5 py-3.5">
                        <div className="min-w-0 max-w-[260px]">
                          <Link
                            href={`/profile/search/project/${project.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors truncate block"
                          >
                            {project.name}
                          </Link>
                          <p className="text-xs text-gray-500 truncate">
                            {getAreaLabel(project.area)}
                            {project.techStack.length > 0 && (
                              <>
                                <span aria-hidden="true"> · </span>
                                <TechStackTextList
                                  techStack={project.techStack}
                                  variant="inline"
                                  maxVisible={3}
                                  separator=", "
                                  emptyText={null}
                                  className="text-gray-500"
                                />
                              </>
                            )}
                          </p>
                        </div>
                      </td>

                      <td
                        className="px-4 py-3.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.teamlead ? (
                          <Link
                            href={`/profile/search/user/${project.teamlead.id}`}
                            className="text-xs text-gray-300 hover:text-blue-400 transition-colors truncate block max-w-[150px]"
                          >
                            {project.teamlead.name}
                          </Link>
                        ) : (
                          <span className="text-xs text-gray-500">—</span>
                        )}
                      </td>

                      <td
                        className="px-4 py-3.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          value={project.status}
                          disabled={updateStatusMutation.isPending}
                          aria-label={`Статус для ${project.name}`}
                          onChange={(e) =>
                            updateStatusMutation.mutate({
                              id: project.id,
                              status: e.target.value as
                                | ProjectStatus
                                | "ARCHIVED",
                            })
                          }
                          className={`bg-transparent text-xs font-medium focus:outline-none cursor-pointer ${statusMeta.textClass}`}
                        >
                          {PROJECT_STATUS_OPTIONS.map((opt) => (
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
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-blue-500"
                              style={{ width: `${progressVal}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-300 tabular-nums">
                            {progressVal}%
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <span className="inline-flex items-center justify-end gap-1 text-xs text-gray-300 tabular-nums">
                          <FiUsers className="w-3.5 h-3.5 text-gray-500" />
                          {project.currentTeamCount}/{project.maxTeamCount}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <span className="inline-flex items-center justify-end gap-1 text-sm text-gray-200 tabular-nums">
                          <FiStar className="w-3.5 h-3.5 text-amber-400" />
                          {project.rating.toFixed(1)}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-xs text-gray-400 tabular-nums whitespace-nowrap">
                        {formatShortDate(project.createdAt)}
                      </td>

                      <td
                        className="px-5 py-3.5 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-1">
                          <Link
                            href={`/profile/search/project/${project.id}`}
                            title="Открыть страницу проекта"
                            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                          >
                            <FiArrowUpRight className="w-4 h-4" />
                          </Link>

                          {(() => {
                            const safeGithubUrl = getSafeExternalUrl(project.githubUrl);
                            return safeGithubUrl ? (
                              <a
                                href={safeGithubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Репозиторий GitHub"
                                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                              >
                                <FiGithub className="w-4 h-4" />
                              </a>
                            ) : null;
                          })()}

                          {(() => {
                            const safeLiveUrl = getSafeExternalUrl(project.liveUrl);
                            return safeLiveUrl ? (
                              <a
                                href={safeLiveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Демо проекта"
                                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                              >
                                <FiExternalLink className="w-4 h-4" />
                              </a>
                            ) : null;
                          })()}

                          <button
                            type="button"
                            title="Удалить проект"
                            onClick={() => setProjectToDelete(project)}
                            className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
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
            {projects.map((project) => {
              const statusMeta = getProjectStatusMeta(project.status);
              const progressVal = Math.min(
                100,
                Math.max(0, Math.round(project.progress)),
              );
              return (
                <div
                  key={project.id}
                  onClick={() =>
                    router.push(`/profile/search/project/${project.id}`)
                  }
                  className="p-4 space-y-3 hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/profile/search/project/${project.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-sm font-medium text-white truncate block"
                      >
                        {project.name}
                      </Link>
                      <p className="text-xs text-gray-500 truncate">
                        {getAreaLabel(project.area)}
                        {project.teamlead?.name && (
                          <>
                            <span aria-hidden="true"> · </span>
                            {project.teamlead.name}
                          </>
                        )}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium shrink-0 ${statusMeta.textClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-400 tabular-nums">
                    <span>Прогресс: {progressVal}%</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Команда: {project.currentTeamCount}/{project.maxTeamCount}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <FiStar className="w-3 h-3 text-amber-400" />
                      {project.rating.toFixed(1)}
                    </span>
                  </div>

                  <div
                    className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <select
                      value={project.status}
                      disabled={updateStatusMutation.isPending}
                      aria-label={`Статус для ${project.name}`}
                      onChange={(e) =>
                        updateStatusMutation.mutate({
                          id: project.id,
                          status: e.target.value as ProjectStatus | "ARCHIVED",
                        })
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-gray-200 cursor-pointer"
                    >
                      {PROJECT_STATUS_OPTIONS.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          className="bg-[#16181f]"
                        >
                          {opt.label}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      aria-label="Удалить проект"
                      onClick={() => setProjectToDelete(project)}
                      className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Footer */}
          <div className="px-5 py-3.5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500 tabular-nums">
              Показано {projects.length} из {totalProjects} проектов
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
        isOpen={Boolean(projectToDelete)}
        title={`Удалить проект «${projectToDelete?.name ?? ""}»?`}
        description="Все задачи, чаты, роли и история этого проекта будут удалены безвозвратно."
        confirmLabel="Удалить проект"
        variant="danger"
        isPending={deleteProjectMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setProjectToDelete(null)}
      />
    </div>
  );
};

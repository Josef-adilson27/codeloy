"use client";
import { Pagination } from "@/components/ui/Pagination";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { EditableSection } from "@/components/common/form/EditableSection";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FiCheckCircle, FiChevronRight, FiStar, FiUsers } from "react-icons/fi";
import { LuFolderGit } from "react-icons/lu";
import { usePagination } from "@/hooks/usePagination";

type ProjectFilter = "ALL" | "ACTIVE" | "COMPLETED";

const STATUS_BADGE: Record<string, { label: string; className: string }> = {
  ACTIVE: {
    label: "Активен",
    className: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  },
  COMPLETED: {
    label: "Завершён",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  PAUSED: {
    label: "На паузе",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
};

export const CompletedProjectsList = () => {

  const { projects = [] } = useAppUserData();
  const [filter, setFilter] = useState<ProjectFilter>("ALL");

  const pagination = usePagination({ initialLimit: 4 });
  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    pagination;

  const filteredProjects = useMemo(() => {
    if (filter === "ALL") return projects;
    return projects.filter((p) => p.status === filter);
  }, [projects, filter]);

  useEffect(() => {
    setTotalItems(filteredProjects.length);
  }, [filteredProjects.length, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [filter, resetPage]);

  const startIndex = (page - 1) * limit;
  const paginatedProjects = filteredProjects.slice(
    startIndex,
    startIndex + limit,
  );

  const filterControl =
    projects.length > 0 ? (
      <div className="flex items-center gap-1 rounded-lg bg-gray-900/80 p-1 border border-gray-800">
        {(
          [
            { key: "ALL", label: "Все" },
            { key: "ACTIVE", label: "Активные" },
            { key: "COMPLETED", label: "Завершённые" },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
              filter === item.key
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    ) : null;

  return (
    <EditableSection
      title="Командные проекты"
      subtitle="Проекты, в которых вы участвуете или участвовали на платформе"
      icon={LuFolderGit}
      headerAction={filterControl}
    >
      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center text-center py-8 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
          <div className="w-11 h-11 rounded-full bg-gray-800/80 flex items-center justify-center mb-3">
            <FiCheckCircle className="w-5 h-5 text-gray-500" />
          </div>
          <p className="text-sm font-medium text-gray-200">
            {projects.length === 0
              ? "Командных проектов пока нет"
              : "Нет проектов по выбранному фильтру"}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Участие в командных проектах отобразится здесь
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-2.5">
            {paginatedProjects.map((project) => {
              const badge = STATUS_BADGE[project.status] ?? {
                label: project.status,
                className: "bg-gray-800 text-gray-300 border-gray-700",
              };
              return (
                <Link
                  key={project.id}
                  href={`account/project/${project.id}`}
                  className="block group"
                >
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-blue-500/40 hover:bg-gray-800/50 transition-all">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-white truncate">
                          {project.name}
                        </p>
                        <span
                          className={`px-2 py-0.5 text-xs rounded-md border shrink-0 ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      {project.description && (
                        <p className="text-sm text-gray-400 truncate mt-1">
                          {project.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-2 text-xs text-gray-500">
                        {project.techStack?.length > 0 && (
                          <>
                            <span className="truncate max-w-[200px]">
                              {Array.isArray(project.techStack)
                                ? project.techStack.slice(0, 3).join(", ")
                                : project.techStack}
                            </span>
                            <span className="text-gray-700">·</span>
                          </>
                        )}
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <FiUsers className="w-3.5 h-3.5" />
                          {project.teamSize ??
                            project.currentTeamCount ??
                            project.participants?.length ??
                            0}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <FiStar className="w-3.5 h-3.5 text-amber-400" />
                          {project.rating
                            ? Number(project.rating).toFixed(1)
                            : "0"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {project.completedAt && (
                        <span className="hidden sm:inline text-xs text-gray-500 tabular-nums">
                          {new Date(project.completedAt).toLocaleDateString(
                            "ru-RU",
                          )}
                        </span>
                      )}
                      <FiChevronRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          {totalPages > 1 && (
            <div className="pt-2 flex justify-center">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={goToPage}
                disabled={false}
              />
            </div>
          )}
        </div>
      )}
    </EditableSection>
  );
};

export default CompletedProjectsList;
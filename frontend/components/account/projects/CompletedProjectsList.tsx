"use client";
import { Pagination } from "@/components/ui/Pagination";
import { usePagination } from "@/components/filter_searching/usePagination";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import Link from "next/link";
import React, { useEffect, useMemo } from "react";

import { FiChevronRight, FiStar, FiUsers, FiCheckCircle } from "react-icons/fi";

export const CompletedProjectsList = () => {
  const { projects } = useAppUserData();


  const pagination = usePagination({ initialLimit: 3 });

  const completedProjects =  projects?.filter((p) => p.status === 'ACTIVE') || [];

  useEffect(() => {
    pagination.setTotalItems(completedProjects.length);
  }, [completedProjects.length, pagination]);


  useEffect(() => {
    pagination.resetPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  if (completedProjects.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <FiCheckCircle className="w-12 h-12 mx-auto text-gray-600 mb-3" />
        <p className="text-lg font-medium">Нет завершённых проектов</p>
        <p className="text-sm">Завершённые проекты появятся здесь</p>
      </div>
    );
  }

  // Считаем срез для текущей страницы
  const startIndex = (pagination.page - 1) * pagination.limit;
  const endIndex = startIndex + pagination.limit;
  const paginatedProjects = completedProjects.slice(startIndex, endIndex);

  return (
    <div className="space-y-2">
      {paginatedProjects.map((project) => (
        <Link
          key={project.id}
          href={`/profile/account/completed_projects/${project.id}`}
          className="block group"
        >
          <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800/20 border border-gray-700/30 hover:border-blue-500/30 hover:bg-gray-800/40 transition-all duration-200">
            {/* Левая часть */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-white truncate">
                  {project.name}
                </p>
                <span className="px-1.5 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full flex-shrink-0">
                  Завершён
                </span>
              </div>

              <div className="flex items-center gap-3 mt-0.5">
                <p className="text-sm text-gray-400 truncate">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                <span className="truncate max-w-[120px]">
                  {Array.isArray(project.techStack)
                    ? project.techStack.join(', ')
                    : project.techStack}
                </span>
                <span className="w-1 h-1 bg-gray-600 rounded-full" />
                <span className="flex items-center gap-0.5">
                  <FiUsers className="w-3 h-3" />
                  {project.teamSize || 0}
                </span>
                <span className="flex items-center gap-0.5">
                  <FiStar className="w-3 h-3 text-yellow-500" />
                  {project.rating || 0}
                </span>
              </div>
            </div>

            {/* Правая часть */}
            <div className="flex items-center gap-3 flex-shrink-0 ml-4">
              <div className="text-right">
                <div className="text-xs text-gray-500">
                  {project.completedAt
                    ? new Date(project.completedAt).toLocaleDateString(
                        'ru-RU',
                      )
                    : '—'}
                </div>
              </div>
              <FiChevronRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        </Link>
      ))}

      {pagination.totalPages > 1 && (
        <Pagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={pagination.goToPage}
          disabled={false}
        />
      )}
    </div>
  );
};

export default CompletedProjectsList;
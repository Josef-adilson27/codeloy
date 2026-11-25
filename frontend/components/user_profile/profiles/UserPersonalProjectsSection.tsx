"use client";

import { useGetPersonalProjectsByUserId } from "@/api/project/project.hooks";
import { PersonalProjectResponse } from "@/api/project/types";
import { EditableSection } from "@/components/common/form/EditableSection";

import { AccountProjectsSkeleton } from "@/components/skeletons/AccountSectionSkeletons";
import { Pagination } from "@/components/ui/Pagination";
import { useEffect } from "react";
import { FiExternalLink, FiFolder, FiGithub } from "react-icons/fi";
import { safeHttpHref } from "./types";
import { usePagination } from "@/hooks/usePagination";

interface UserPersonalProjectsSectionProps {
  userId: string;
  initialProjects?: PersonalProjectResponse[];
}

export const UserPersonalProjectsSection = ({
  userId,
  initialProjects,
}: UserPersonalProjectsSectionProps) => {
  const {
    data: fetchedProjects,
    isLoading,
    isError,
    refetch,
  } = useGetPersonalProjectsByUserId(userId);

  const projects = fetchedProjects ?? initialProjects ?? [];

  const pagination = usePagination({ initialLimit: 3 });
  const { page, limit, totalPages, goToPage, setTotalItems } = pagination;

  useEffect(() => {
    setTotalItems(projects.length);
  }, [projects.length, setTotalItems]);

  const startIndex = (page - 1) * limit;
  const paginatedProjects = projects.slice(startIndex, startIndex + limit);

  return (
    <EditableSection
      title="Личные проекты"
      subtitle="Pet-проекты, ссылки на репозитории и демо"
      icon={FiFolder}
      headerAction={
        projects.length > 0 ? (
          <span className="text-xs text-gray-500 tabular-nums">
            {projects.length}
          </span>
        ) : null
      }
    >
      {isLoading && !initialProjects ? (
        <AccountProjectsSkeleton />
      ) : isError && !initialProjects?.length ? (
        <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
          <span>Не удалось загрузить личные проекты</span>
          <button
            type="button"
            onClick={() => refetch()}
            className="text-blue-400 transition hover:text-blue-300"
          >
            Повторить
          </button>
        </div>
      ) : projects.length === 0 ? (
        <div className="flex flex-col items-center text-center py-8 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
          <div className="w-11 h-11 rounded-full bg-gray-800/80 flex items-center justify-center mb-3">
            <FiFolder className="w-5 h-5 text-gray-500" />
          </div>
          <p className="text-sm font-medium text-gray-200">
            Личных проектов пока нет
          </p>
          <p className="text-xs text-gray-500 mt-1 max-w-xs">
            Пользователь ещё не добавил собственные pet-проекты
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <ul className="space-y-2.5">
            {paginatedProjects.map((project) => {
              const demoHref = safeHttpHref(project.url);
              const githubHref = safeHttpHref(project.githubUrl);

              return (
                <li
                  key={project.id}
                  className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 rounded-xl border border-gray-800 bg-gray-900/50 p-3.5 transition-colors hover:border-blue-500/40 hover:bg-gray-800/40"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-white">
                      {project.name}
                    </p>

                    {project.description && (
                      <p className="mt-1 line-clamp-2 text-sm text-gray-400">
                        {project.description}
                      </p>
                    )}

                    {(demoHref || githubHref) && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-3">
                        {demoHref && (
                          <a
                            href={demoHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-blue-400 transition hover:text-blue-300"
                          >
                            <FiExternalLink className="h-3.5 w-3.5" />
                            <span>Демо</span>
                          </a>
                        )}
                        {githubHref && (
                          <a
                            href={githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-gray-400 transition hover:text-white"
                          >
                            <FiGithub className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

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

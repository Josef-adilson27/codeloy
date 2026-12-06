"use client";

import { useEffect, useMemo } from "react";
import { FiExternalLink, FiFolder, FiGithub } from "react-icons/fi";

import { useGetPersonalProjects } from "@/api/project/project.hooks";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { Pagination } from "@/components/ui/Pagination";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useModal } from "@/contexts/ModalContext";
import { usePagination } from "@/hooks/usePagination";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { ProfileErrorState } from "../layout/ProfileErrorState";
import { ProfileSection } from "../layout/ProfileSection";
import { safeHttpHref } from "../utils";
import { PersonalProjectResponse } from "@/api/project/types";
import { User } from "@/api/auth/types";

interface PersonalProjectsViewProps {
  projects: PersonalProjectResponse[];
  isOwn: boolean;
  isLoading?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
}

const PersonalProjectsView = ({
  projects,
  isOwn,
  isLoading = false,
  errorMessage = null,
  onRetry,
}: PersonalProjectsViewProps) => {
  const { openModal } = useModal();
  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    usePagination({ initialLimit: 2 });

  useEffect(() => {
    setTotalItems(projects.length);
    resetPage();
  }, [projects.length, setTotalItems, resetPage]);

  const paginatedProjects = useMemo(() => {
    const startIndex = (page - 1) * limit;
    return projects.slice(startIndex, startIndex + limit);
  }, [projects, page, limit]);

  const headerAction = isOwn ? (
    <PrimaryButton
      type="button"
      variant="primary"
      onClick={() => openModal("personalProjectModal", {})}
    >
      Добавить проект
    </PrimaryButton>
  ) : null;

  return (
    <ProfileSection
      title="Личные проекты"
      subtitle="Pet-проекты, ссылки на репозитории и демо"
      icon={FiFolder}
      headerAction={headerAction}
    >
      {isLoading ? (
        <SkeletonFactory type="account.projects" />
      ) : errorMessage && onRetry ? (
        <ProfileErrorState message={errorMessage} onRetry={onRetry} />
      ) : projects.length === 0 ? (
        <ProfileEmptyState
          icon={FiFolder}
          title="Личных проектов пока нет"
          subtitle={
            isOwn
              ? "Добавьте свои pet-проекты, чтобы показать код и демо"
              : "Пользователь ещё не добавил собственные pet-проекты"
          }
        />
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
    </ProfileSection>
  );
};

const OwnPersonalProjectsList = () => {
  const {
    data: projects = [],
    isLoading,
    error,
    isError,
    refetch,
  } = useGetPersonalProjects();

  return (
    <PersonalProjectsView
      projects={projects}
      isOwn
      isLoading={isLoading}
      errorMessage={
        isError || error
          ? error?.message || "Не удалось загрузить личные проекты"
          : null
      }
      onRetry={() => refetch()}
    />
  );
};

export const PersonalProjectsList = ({
  user,
  isOwn,
}: {
  user: User;
  isOwn: boolean;
}) => {
  if (isOwn) {
    return <OwnPersonalProjectsList />;
  }

  return (
    <PersonalProjectsView
      projects={user.personalProjects ?? []}
      isOwn={false}
    />
  );
};

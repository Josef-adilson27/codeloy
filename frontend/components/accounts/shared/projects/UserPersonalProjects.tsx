"use client";

import { ProfileSectionWrapper_shared } from "@/components/accounts/shared/ProfileSectionWrapper_shared";

import { Pagination } from "@/components/ui/Pagination";
import { useEffect, useMemo } from "react";
import { FiExternalLink, FiFolder, FiGithub } from "react-icons/fi";

import { usePagination } from "@/hooks/usePagination";

import { User } from "@/api/auth/types";
import { safeHttpHref } from "../../user/utils";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useModal } from "@/contexts/ModalContext";
import { useGetPersonalProjects } from "@/api/project/project.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";

export const UserPersonalProjects = ({ user, isOwn }: { user: User,isOwn:boolean }) => {
  const {
    data: myOwnPersonalProjects = [],
    isLoading,
    error,
    isError,
    refetch,
  } = useGetPersonalProjects();

  const { user: currentUser } = useAppUserData();
  const targetUserId = currentUser.id;


  const projects = isOwn ? myOwnPersonalProjects : user.personalProjects;

  const headerAction = isOwn ? (
    <PrimaryButton
      type="button"
      variant="primary"
      onClick={() => openModal("personalProjectModal", {})}
    >
      Добавить проект
    </PrimaryButton>
  ) : null;

  const { openModal } = useModal();
  const pagination = usePagination({ initialLimit: 2 });
  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    pagination;

  useEffect(() => {
    setTotalItems(projects.length);
    resetPage();
  }, [projects.length, setTotalItems, resetPage]);

  const paginatedProjects = useMemo(() => {
    const startIndex = (page - 1) * limit;
    return projects.slice(startIndex, startIndex + limit);
  }, [projects, page, limit]);

  return (
    <ProfileSectionWrapper_shared
      title="Личные проекты"
      subtitle="Pet-проекты, ссылки на репозитории и демо"
      icon={FiFolder}
      headerAction={headerAction}
    >
      {isLoading ? (
        <SkeletonFactory type="account.projects" />
      ) : isError || error ? (
        <div className="flex flex-col items-center justify-center gap-3 p-6 bg-red-500/10 border border-red-500/20 rounded-xl text-center">
          <p className="text-red-400 text-sm">
            {error?.message || "Не удалось загрузить фотографии"}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition text-sm"
          >
            Попробовать снова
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
    </ProfileSectionWrapper_shared>
  );
};

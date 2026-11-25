"use client";

import {
  useDeletePersonalProject,
  useGetPersonalProjects,
} from "@/api/project/project.hooks";
import { PersonalProjectResponse } from "@/api/project/types";
import { EditableSection } from "@/components/common/form/EditableSection";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useModal } from "@/contexts/ModalContext";
import { parseHttpUrl } from "@/schemas/personal-project.schema";
import { AccountProjectsSkeleton } from "@/components/skeletons/AccountSectionSkeletons";
import { useState } from "react";
import {
  FiEdit2,
  FiExternalLink,
  FiFolder,
  FiGithub,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";

const safeHref = (url?: string | null) => parseHttpUrl(url ?? "")?.href;

export const MyPersonalProjects = () => {
  const {
    data: projects = [],
    isLoading,
    isError,
    refetch,
  } = useGetPersonalProjects();
  const deleteProject = useDeletePersonalProject();

  const { openModal } = useModal();
  const [pendingDelete, setPendingDelete] =
    useState<PersonalProjectResponse | null>(null);

  const handleAdd = () => {
    openModal("personalProjectModal", { project: null });
  };

  const handleEdit = (project: PersonalProjectResponse) => {
    openModal("personalProjectModal", { project });
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await deleteProject.mutateAsync(pendingDelete.id);
      setPendingDelete(null);
    } catch {
      // ошибка показана тостом в хуке
    }
  };

  const headerAction = (
    <PrimaryButton
      type="button"
      variant="primary"
      onClick={handleAdd}
      className="!py-1.5 !px-3 text-xs sm:text-sm"
    >
      <FiPlus className="w-3.5 h-3.5" />
      Добавить
    </PrimaryButton>
  );

  return (
    <>
      <EditableSection
        title="Личные проекты"
        subtitle="Pet-проекты, ссылки на репозитории и демо"
        icon={FiFolder}
        headerAction={headerAction}
      >
        {isLoading ? (
          <AccountProjectsSkeleton />
        ) : isError ? (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
            <span>Не удалось загрузить проекты</span>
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
            <p className="text-xs text-gray-500 mt-1 mb-4 max-w-xs">
              Добавьте pet-проекты, которыми гордитесь — со ссылкой на демо и
              исходный код
            </p>
            <PrimaryButton type="button" variant="primary" onClick={handleAdd}>
              <FiPlus className="w-4 h-4" />
              Добавить проект
            </PrimaryButton>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {projects.map((project) => {
              const demoHref = safeHref(project.url);
              const githubHref = safeHref(project.githubUrl);

              return (
                <li
                  key={project.id}
                  className="group flex items-start justify-between gap-3 rounded-xl border border-gray-800 bg-gray-900/50 p-3.5 transition-all hover:border-blue-500/40 hover:bg-gray-800/40"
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
                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        {demoHref && (
                          <a
                            href={demoHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-blue-400 transition hover:text-blue-300"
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
                            className="inline-flex items-center gap-1 text-xs text-gray-400 transition hover:text-white"
                          >
                            <FiGithub className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => handleEdit(project)}
                      aria-label={`Редактировать ${project.name}`}
                      title="Редактировать"
                      className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-800 hover:text-white"
                    >
                      <FiEdit2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingDelete(project)}
                      aria-label={`Удалить ${project.name}`}
                      title="Удалить"
                      className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/15 hover:text-red-400"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </EditableSection>

      {pendingDelete && (
        <ModalWrapper
          title="Удалить проект?"
          desc={`Проект «${pendingDelete.name}» будет удалён навсегда. Это действие нельзя отменить.`}
          onClose={() => !deleteProject.isPending && setPendingDelete(null)}
        >
          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
            <PrimaryButton
              type="button"
              variant="gray_800"
              className="w-full sm:flex-1"
              onClick={() => setPendingDelete(null)}
              disabled={deleteProject.isPending}
            >
              Отмена
            </PrimaryButton>
            <PrimaryButton
              type="button"
              variant="danger"
              className="w-full sm:flex-1"
              onClick={confirmDelete}
              disabled={deleteProject.isPending}
              loading={deleteProject.isPending}
            >
              <FiTrash2 className="h-4 w-4" />
              Удалить
            </PrimaryButton>
          </div>
        </ModalWrapper>
      )}
    </>
  );
};

export default MyPersonalProjects;
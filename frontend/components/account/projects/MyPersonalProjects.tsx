// components/profile/MyPersonalProjects.tsx
'use client';

import { useDeletePersonalProject, useGetPersonalProjects } from '@/api/project/project.hooks';
import { PersonalProjectResponse } from '@/api/project/types';
import { useModal } from '@/contexts/ModalContext';
import { parseHttpUrl } from '@/schemas/personal-project.schema';
import { useState } from 'react';
import {
  FiPlus,
  FiGithub,
  FiExternalLink,
  FiEdit2,
  FiTrash2,
  FiFolder,
} from 'react-icons/fi';


const HOVER_REVEAL =
  'opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100';


const safeHref = (url?: string | null) => parseHttpUrl(url ?? '')?.href;

export const MyPersonalProjects = () => {
  // ============================================
  // ДАННЫЕ
  // ============================================
  const { data: projects = [], isLoading, isError, refetch } =
    useGetPersonalProjects();
  const deleteProject = useDeletePersonalProject();

  // ============================================
  // МОДАЛКИ
  // ============================================
  const { openModal, closeModal } = useModal();

  
  const [pendingDelete, setPendingDelete] =
    useState<PersonalProjectResponse | null>(null);

  // ============================================
  // ОБРАБОТЧИКИ
  // ============================================
  const handleAdd = () => {
    openModal('personalProjectModal', { project: null });
  };

  const handleEdit = (project: PersonalProjectResponse) => {
    openModal('personalProjectModal', { project });
  };

  const handleCloseDeleteModal = () => {
    setPendingDelete(null);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await deleteProject.mutateAsync(pendingDelete.id);
      setPendingDelete(null);
    } catch {
      // тост уже показан в хуке, окно подтверждения остаётся
    }
  };

  // ============================================
  // КНОПКА "ДОБАВИТЬ"
  // ============================================
  const addButton = (
    <button
      type="button"
      onClick={handleAdd}
      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs text-white transition hover:bg-blue-700"
    >
      <FiPlus className="h-3 w-3" />
      Добавить
    </button>
  );

  // ============================================
  // КОНТЕНТ (загрузка / ошибка / пусто / список)
  // ============================================
  let content: React.ReactNode;

  // 👇 ЗАГРУЗКА
  if (isLoading) {
    content = (
      <div className="flex justify-center py-8">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
      </div>
    );
  }
  // 👇 ОШИБКА
  else if (isError) {
    content = (
      <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
        Не удалось загрузить проекты
        <button
          type="button"
          onClick={() => refetch()}
          className="text-blue-400 transition hover:text-blue-300"
        >
          Повторить
        </button>
      </div>
    );
  }
  // 👇 ПУСТО
  else if (projects.length === 0) {
    content = (
      <div className="py-12 text-center text-gray-400">
        <FiFolder className="mx-auto mb-3 h-12 w-12 text-gray-600" />
        <p className="text-lg font-medium">Нет личных проектов</p>
        <p className="mb-4 text-sm">Добавьте проекты, которыми гордитесь</p>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white transition hover:bg-blue-700"
        >
          <FiPlus className="h-4 w-4" />
          Добавить проект
        </button>
      </div>
    );
  }
  // 👇 СПИСОК
  else {
    content = (
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-medium text-gray-200">Личные проекты</h3>
          {addButton}
        </div>

        <ul className="space-y-2">
          {projects.map((project) => {
            const demoHref = safeHref(project.url);
            const githubHref = safeHref(project.githubUrl);

            return (
              <li
                key={project.id}
                className="group flex items-start justify-between gap-3 rounded-lg border border-gray-700/30 bg-gray-800/20 p-3 transition-all hover:border-blue-500/30 hover:bg-gray-800/40"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-white">
                    {project.name}
                  </p>

                  {project.description && (
                    <p className="mt-0.5 line-clamp-2 text-sm text-gray-400">
                      {project.description}
                    </p>
                  )}

                  <div className="mt-1.5 flex items-center gap-3">
                    {demoHref && (
                      <a
                        href={demoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={demoHref}
                        className="flex items-center gap-1 text-xs text-blue-400 transition hover:text-blue-300"
                      >
                        <FiExternalLink className="h-3 w-3" />
                        Демо
                      </a>
                    )}
                    {githubHref && (
                      <a
                        href={githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={githubHref}
                        className="flex items-center gap-1 text-xs text-gray-400 transition hover:text-white"
                      >
                        <FiGithub className="h-3 w-3" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

                <div
                  className={`flex shrink-0 items-center gap-1 transition ${HOVER_REVEAL}`}
                >
                  <button
                    type="button"
                    onClick={() => handleEdit(project)}
                    aria-label={`Редактировать ${project.name}`}
                    title="Редактировать"
                    className="rounded p-1.5 text-gray-400 transition hover:bg-gray-700/50 hover:text-white"
                  >
                    <FiEdit2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(project)}
                    aria-label={`Удалить ${project.name}`}
                    title="Удалить"
                    className="rounded p-1.5 text-gray-400 transition hover:bg-red-500/20 hover:text-red-400"
                  >
                    <FiTrash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // ============================================
  // РЕНДЕР
  // ============================================
  return (
    <>
      {content}

      {/* 👇 Модалка подтверждения удаления */}
      {pendingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-gray-700 bg-gray-900 p-6">
            <h3 className="text-lg font-semibold text-white">
              Удалить проект?
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Проект «{pendingDelete.name}» будет удалён навсегда. Это действие
              нельзя отменить.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={handleCloseDeleteModal}
                disabled={deleteProject.isPending}
                className="flex-1 rounded-lg bg-gray-800 px-4 py-2.5 text-gray-300 transition hover:bg-gray-700 disabled:opacity-50"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleteProject.isPending}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                {deleteProject.isPending ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Удаление...
                  </>
                ) : (
                  <>
                    <FiTrash2 className="h-4 w-4" />
                    Удалить
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MyPersonalProjects;
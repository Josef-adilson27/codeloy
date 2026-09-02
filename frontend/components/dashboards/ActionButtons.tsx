// components/overview/ActionButtons.tsx
"use client";

import Link from "next/link";
import { useModal } from "@/contexts/ModalContext";

import {
  FiPlayCircle,
  FiPauseCircle,
  FiCheckCircle,
  FiEdit2,
  FiTrash2,
  FiShare2,
  FiBookmark,
} from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import { Project } from "@/types/project";

interface ActionButtonsProps {
  project: Project;
}

export const ActionButtons = ({ project }: ActionButtonsProps) => {
  const { openModal } = useModal();

  const completeProjectModalOpen = () => {
    openModal("complete", {});
  };
  const ProjectStatusModallOpen = () => {
    openModal("pauseProject", {});
  };
  const isPaused = project.status === "PAUSED";
  const isCompleted = project.status === "COMPLETED";

  return (
    <div className="flex flex-wrap items-center gap-2 lg:justify-end lg:shrink-0">
      {!isCompleted && (
        <PrimaryButton
          variant={isPaused ? "primary" : "warn"}
          onClick={ProjectStatusModallOpen}
          aria-label={isPaused ? "Возобновить проект" : "Поставить на паузу"}
          className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm"
        >
          {isPaused ? (
            <FiPlayCircle className="w-4 h-4 shrink-0" />
          ) : (
            <FiPauseCircle className="w-4 h-4 shrink-0" />
          )}
          <span className="hidden sm:inline">
            {isPaused ? "Возобновить" : "Пауза"}
          </span>
        </PrimaryButton>
      )}

      {!isCompleted && (
        <PrimaryButton
          variant="success"
          onClick={completeProjectModalOpen}
          aria-label="Завершить проект"
          className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm"
        >
          <FiCheckCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Завершить</span>
        </PrimaryButton>
      )}

      {!isCompleted && (
        <Link href={`profile/edit_project/${project.id}`}>
          <PrimaryButton
            variant="gray_800"
            aria-label="Редактировать проект"
            className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm"
          >
            <FiEdit2 className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Редактировать</span>
          </PrimaryButton>
        </Link>
      )}
    </div>
  );
};

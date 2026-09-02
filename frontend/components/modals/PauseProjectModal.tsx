"use client";
import { useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useChangeProjectsStatus } from "@/api/project/project.hooks";
import { ModalPropsMap, useModal } from "@/contexts/ModalContext";
import { useProjects } from "@/contexts/ProjectContext";

type Props = ModalPropsMap["pauseProject"] & { onClose: () => void };

export const PauseProjectModal = ({ onClose }: Props) => {
  const { activeProject } = useProjects();
  const [pauseReason, setPauseReason] = useState("");

  const changeProjectStatus = useChangeProjectsStatus();
  const isSubmitting = changeProjectStatus.isPending;

  const handleSubmit = async () => {
    if (activeProject?.status == "ACTIVE") {
      await changeProjectStatus.mutateAsync({
        projectId: activeProject.id,
        status: "PAUSED",
        pauseReason: pauseReason,
      });
      onClose();
    }

    if (activeProject?.status == "PAUSED") {
      await changeProjectStatus.mutateAsync({
        projectId: activeProject.id,
        status: "ACTIVE",
        pauseReason: pauseReason,
      });

      onClose();
    }
  };

  const handleCancel = () => {
    setPauseReason("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm">
      <div className=" card-modal animate-fade-zoom flex flex-col gap-5 rounded-2xl p-6 max-w-md w-full ">
        <h3 className="text-lg font-semibold text-white">Подтверждение</h3>

        {activeProject?.status == "ACTIVE" ? (
          <>
            <p className="text-md text-gray-300">
              Прежде чем поставить проект на паузу, объясните разработчикам
              причину остановки и укажите примерную дату следующего начала.
            </p>
            <textarea
              title="причина остановки"
              placeholder="Укажите причину приостановки проекта..."
              value={pauseReason}
              onChange={(e) => setPauseReason(e.target.value)}
              className="bg-gray-800/50 rounded-lg p-3 text-white placeholder:text-gray-500 border border-gray-700 focus:outline-none focus:border-blue-500 resize-none"
              rows={4}
            />
          </>
        ) : (
          <>
            <p>
              Уведомление об активации будет разослано всем участникам текущего
              проекта
            </p>
          </>
        )}

        <div className="flex gap-3 mt-2">
          <PrimaryButton
            variant="gray_800"
            className="flex-1"
            onClick={handleCancel}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            variant={activeProject?.status == "PAUSED" ? "primary" : "warn"}
            className="flex items-center gap-2 flex-1"
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            loading={isSubmitting}
          >
            {activeProject?.status == "PAUSED"
              ? "Возобновить"
              : "Поставить на паузу"}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

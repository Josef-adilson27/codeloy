"use client";

import { useState } from "react";
import { FiPauseCircle, FiPlayCircle } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useChangeProjectsStatus } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "./ModalWrapper";
import { PrimaryTextarea } from "../ui/inputs/PrimaryTextarea";


type Props = ModalPropsMap["pauseProject"] & { onClose: () => void };

export const PauseProjectModal = ({ onClose }: Props) => {
  const { activeProject } = useAppUserData();
  const [pauseReason, setPauseReason] = useState("");

  const changeProjectStatus = useChangeProjectsStatus();
  const isSubmitting = changeProjectStatus.isPending;
  const isPaused = activeProject?.status === "PAUSED";

  const handleSubmit = async () => {
    if (!activeProject?.id || isSubmitting) return;

    await changeProjectStatus.mutateAsync({
      projectId: activeProject.id,
      status: isPaused ? "ACTIVE" : "PAUSED",
      pauseReason: isPaused ? "" : pauseReason.trim(),
    });
    setPauseReason("");
    onClose();
  };

  const handleCancel = () => {
    if (isSubmitting) return;
    setPauseReason("");
    onClose();
  };

  return (
    <ModalWrapper
      title={isPaused ? "Возобновить проект?" : "Приостановить проект?"}
      desc={
        isPaused
          ? "Проект снова станет активным, и участники получат уведомление."
          : "Прежде чем поставить проект на паузу, объясните разработчикам причину остановки и укажите примерную дату возобновления."
      }
      icon={isPaused ? FiPlayCircle : FiPauseCircle}
      tone={isPaused ? "default" : "warning"}
      size="md"
      disableClose={isSubmitting}
      onClose={handleCancel}
    >
      <div className="flex flex-col gap-4">
        {!isPaused ? (
          <PrimaryTextarea
            label="Причина приостановки"
            placeholder="Укажите причину приостановки проекта..."
            value={pauseReason}
            disabled={isSubmitting}
            onChange={(e) => setPauseReason(e.target.value)}
            rows={4}
          />
        ) : (
          <p className="text-sm text-gray-300 leading-relaxed">
            Уведомление об активации будет разослано всем участникам текущего
            проекта.
          </p>
        )}

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            type="button"
            variant={isPaused ? "primary" : "warn"}
            fullWidth
            onClick={handleSubmit}
            disabled={isSubmitting}
            loading={isSubmitting}
          >
            {isPaused ? "Возобновить" : "Поставить на паузу"}
          </PrimaryButton>
        </div>
      </div>
    </ModalWrapper>
  );
};

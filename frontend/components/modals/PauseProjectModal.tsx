"use client";
import { useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useChangeProjectsStatus } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "./ModalWrapper";
import { PrimaryInput } from "../ui/PrimaryInput";
import { PrimaryTextarea } from "../ui/PrimaryTextarea";

type Props = ModalPropsMap["pauseProject"] & { onClose: () => void };

export const PauseProjectModal = ({ onClose }: Props) => {
  const { activeProject } = useAppUserData();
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
    <ModalWrapper
      title="Подтверждение"
      desc=" Прежде чем поставить проект на паузу, объясните разработчикам
        причину остановки и укажите примерную дату следующего начала."
      onClose={onClose}
      className="w-xl"
    >
      <div className=" flex flex-col gap-5 ">
        {activeProject?.status == "ACTIVE" ? (

            <PrimaryTextarea
              title="причина остановки"
              placeholder="Укажите причину приостановки проекта..."
              value={pauseReason}
              onChange={(e) => setPauseReason(e.target.value)}
            />
     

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
    </ModalWrapper>
  );
};

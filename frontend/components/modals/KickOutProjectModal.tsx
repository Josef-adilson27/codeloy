"use client";

import { useState } from "react";
import { FiUserX } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useKickOutUser } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "./ModalWrapper";
import { PrimaryTextarea } from "../ui/inputs/PrimaryTextarea";


type Props = ModalPropsMap["kickOut"] & { onClose: () => void };

export const KickOutProjectModal = ({ memberId, onClose }: Props) => {
  const { activeProject } = useAppUserData();
  const [kickOutReason, setKickOutReason] = useState("");

  const kickOut = useKickOutUser();
  const isSubmitting = kickOut.isPending;

  const handleSubmit = async () => {
    if (!activeProject?.id || isSubmitting) return;

    await kickOut.mutateAsync({
      projectId: activeProject.id,
      developerId: memberId,
      kickOutReason: kickOutReason.trim(),
    });
    setKickOutReason("");
    onClose();
  };

  const handleCancel = () => {
    if (isSubmitting) return;
    setKickOutReason("");
    onClose();
  };

  return (
    <ModalWrapper
      title="Исключение участника"
      desc={
        "Прежде чем исключить участника, объясните причину.\nЭто поможет лучше оценивать качество совместной работы на платформе."
      }
      icon={FiUserX}
      tone="danger"
      size="md"
      disableClose={isSubmitting}
      onClose={handleCancel}
    >
      <div className="flex flex-col gap-4">
        <PrimaryTextarea
          label="Причина исключения"
          placeholder="Укажите причину исключения участника..."
          value={kickOutReason}
          disabled={isSubmitting}
          onChange={(e) => setKickOutReason(e.target.value)}
          rows={4}
        />

        <p className="text-xs text-gray-500 leading-relaxed">
          При завершении проекта вы сможете оценить уже выполненную участником
          работу.
        </p>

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
            variant="danger"
            fullWidth
            onClick={handleSubmit}
            disabled={isSubmitting}
            loading={isSubmitting}
          >
            Исключить
          </PrimaryButton>
        </div>
      </div>
    </ModalWrapper>
  );
};

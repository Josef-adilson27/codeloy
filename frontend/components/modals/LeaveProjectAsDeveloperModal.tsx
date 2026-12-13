"use client";

import { useState } from "react";
import { FiLogOut } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useLeavePorjectAsDevelope } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import ModalWrapper from "./ModalWrapper";
import { PrimaryTextarea } from "../ui/inputs/PrimaryTextarea";

type Props = ModalPropsMap["leaveProjectAsDeveloper"] & { onClose: () => void };

export const LeaveProjectModalAsDeveloper = ({ onClose }: Props) => {
  const { activeProject } = useAppUserData();
  const projectId = activeProject?.id;
  const [leaveReason, setLeaveReason] = useState("");

  const leaveProject = useLeavePorjectAsDevelope();
  const isSubmitting = leaveProject.isPending;

  const handleSubmit = async () => {
    if (!projectId) {
      onClose();
      return;
    }

    await leaveProject.mutateAsync({
      projectId,
      leaveReason: leaveReason.trim(),
    });
    setLeaveReason("");
    onClose();
  };

  const handleCancel = () => {
    if (isSubmitting) return;
    setLeaveReason("");
    onClose();
  };

  return (
    <ModalWrapper
      title="Выход из проекта"
      desc="Прежде чем покинуть проект, объясните причину. Это поможет тимлиду и команде понять контекст."
      icon={FiLogOut}
      tone="danger"
      size="md"
      disableClose={isSubmitting}
      onClose={handleCancel}
    >
      <div className="flex flex-col gap-4">
        <PrimaryTextarea
          label="Причина выхода"
          placeholder="Укажите причину выхода из проекта..."
          value={leaveReason}
          disabled={isSubmitting}
          onChange={(e) => setLeaveReason(e.target.value)}
          rows={4}
        />

        <p className="text-xs text-gray-500 leading-relaxed">
          При выходе из проекта данные останутся в вашем личном кабинете, и при
          завершении проекта тимлид сможет оценить уже проделанную вами работу.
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
            Покинуть
          </PrimaryButton>
        </div>
      </div>
    </ModalWrapper>
  );
};

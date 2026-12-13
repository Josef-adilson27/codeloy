"use client";

import { useState } from "react";
import { FiLogOut } from "react-icons/fi";
import { useLeaveProjectByTemlead } from "@/api/project-votes_api/project_votes.hooks";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import type { ModalPropsMap } from "@/contexts/ModalContext";
import ModalWrapper from "../ModalWrapper";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";

type Props = ModalPropsMap["leaveVotingProject"] & { onClose: () => void };

export const LeaveVotingProjectAsTeamleadModal = ({
  projectId,
  onClose,
}: Props) => {
  const leaveVotingProject = useLeaveProjectByTemlead();
  const [reason, setReason] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isSubmitting = leaveVotingProject.isPending;

  const handleLeaveSubmit = async () => {
    if (isSubmitting) return;
    setErrorMessage(null);
    try {
      await leaveVotingProject.mutateAsync({
        projectId,
        reason: reason.trim() || undefined,
      });
      setReason("");
      onClose();
    } catch {
      setErrorMessage("Не удалось покинуть заявку. Попробуйте ещё раз.");
    }
  };

  const handleCancel = () => {
    if (isSubmitting) return;
    setReason("");
    setErrorMessage(null);
    onClose();
  };

  return (
    <ModalWrapper
      title="Покинуть заявку на проект"
      desc="Другой тимлид сможет забрать этот проект и запустить команду."
      icon={FiLogOut}
      tone="warning"
      size="md"
      disableClose={isSubmitting}
      onClose={handleCancel}
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm text-gray-300 leading-relaxed">
          Укажите причину выхода (по желанию) — участники голосования получат
          уведомление.
        </p>

        <PrimaryTextarea
          label="Причина"
          required={false}
          rows={4}
          disabled={isSubmitting}
          placeholder="Например: изменилась загрузка по основным проектам..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          error={errorMessage ?? undefined}
          className="resize-none"
        />

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            disabled={isSubmitting}
            onClick={handleCancel}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            variant="danger"
            fullWidth
            type="button"
            onClick={handleLeaveSubmit}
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

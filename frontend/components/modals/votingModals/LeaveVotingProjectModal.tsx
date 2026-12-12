"use client";

import { useState } from "react";
import { useLeaveProjectByTemlead } from "@/api/project-votes_api/project_votes.hooks";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryTextarea } from "@/components/ui/PrimaryTextarea";
import type { ModalPropsMap } from "@/contexts/ModalContext";
import ModalWrapper from "../ModalWrapper";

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
    setReason("");
    setErrorMessage(null);
    onClose();
  };

  return (
    <ModalWrapper
      title="Покинуть заявку на проект"
      desc="Другой тимлид сможет забрать этот проект и запустить команду."
      onClose={onClose}
    >
      <div className="flex flex-col gap-4 pt-1">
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
          className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition resize-none"
        />

        {errorMessage && (
          <p role="alert" className="text-xs text-rose-400">
            {errorMessage}
          </p>
        )}

        <div className="flex gap-3 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            className="flex-1"
            disabled={isSubmitting}
            onClick={handleCancel}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            variant="danger"
            className="flex items-center justify-center gap-2 flex-1"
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

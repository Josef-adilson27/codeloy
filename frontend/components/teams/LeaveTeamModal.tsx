"use client";

import { useState } from "react";
import { FiLogOut } from "react-icons/fi";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";

interface LeaveTeamModalProps {
  teamName: string;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
}

export const LeaveTeamModal = ({
  teamName,
  isSubmitting,
  onClose,
  onConfirm,
}: LeaveTeamModalProps) => {
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | undefined>();

  const handleClose = () => {
    if (isSubmitting) return;
    setReason("");
    setError(undefined);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = reason.trim();
    if (trimmed.length < 2) {
      setError("Укажите причину выхода (минимум 2 символа)");
      return;
    }
    setError(undefined);
    await onConfirm(trimmed);
    setReason("");
  };

  return (
    <ModalWrapper
      title="Выход из команды"
      desc={`Вы покинете команду «${teamName}». Владелец команды получит уведомление с указанной причиной.`}
      icon={FiLogOut}
      tone="danger"
      size="md"
      disableClose={isSubmitting}
      onClose={handleClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <PrimaryTextarea
          label="Причина выхода *"
          placeholder="Укажите причину выхода из команды..."
          value={reason}
          onChange={(e) => {
            setReason(e.target.value);
            if (error) setError(undefined);
          }}
          error={error}
          maxLength={500}
          showCharCount
          rows={4}
          disabled={isSubmitting}
        />

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton
            type="submit"
            variant="danger"
            fullWidth
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Покинуть команду
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

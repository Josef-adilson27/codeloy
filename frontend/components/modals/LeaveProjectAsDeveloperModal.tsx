"use client";
import { useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useLeavePorjectAsDevelope, useLeavePorjectAsTeamlead } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { PrimaryTextarea } from "../ui/PrimaryTextarea";
import ModalWrapper from "./ModalWrapper";

type Props = ModalPropsMap["leaveProjectAsDeveloper"] & { onClose: () => void };

export const LeaveProjectModalAsDeveloper = ({ onClose }: Props) => {
  const { activeProject } = useAppUserData();
  const projectId = activeProject?.id;
  const [leaveReason, setLeaveReason] = useState("");

  const leavePorject = useLeavePorjectAsDevelope();
  const isSubmitting = leavePorject.isPending;

  const handleSubmit = async () => {
    if (!projectId) {
      onClose();
      return;
    }

    await leavePorject.mutateAsync({
      projectId,
      leaveReason: leaveReason.trim(),
    });

    onClose();
  };

  const handleCancel = () => {
    setLeaveReason("");
    onClose();
  };

  return (
    <ModalWrapper
      title="Покидание проекта"
      desc="Прежде чем покинуть проект , объясните причину. Это позволит тимлиду
            и нам лучше понять качество работы всех участников проекта и
            платформы."
      onClose={onClose}
      className="w-2xl"
    >
      <div className="card-modal animate-fade-zoom flex flex-col gap-5 rounded-2xl p-6 max-w-md w-full mx-4 border border-gray-700 bg-gray-900">
        <>
          <PrimaryTextarea
            title="причина остановки"
            placeholder="Укажите причину приостановки проекта..."
            value={leaveReason}
            onChange={(e) => setLeaveReason(e.target.value)}
            rows={4}
          />

          <small>
            При покидании проекта текущие данные этого проекта останутся в вашем
            личном кабинете и при окончании проекта тимлид поставит оценку уже
            сделаной вами работе.
          </small>
        </>

        <div className="flex gap-3 mt-2">
          <PrimaryButton
            variant="gray_800"
            className="flex-1"
            onClick={handleCancel}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            variant="danger"
            className="flex items-center gap-2 flex-1"
            type="button"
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

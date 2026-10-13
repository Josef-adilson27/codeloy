"use client";
import { useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useLeavePorjectAsTeamlead } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";


type Props = ModalPropsMap["leaveProjectAsDeveloper"] & { onClose: () => void };

export const LeaveProjectModalAsDeveloper = ({ onClose }: Props) => {
  const { activeProject } = useAppUserData();
  const projectId = activeProject?.id;
  const [leftReason, setLeftReason] = useState("");

  const leftPorject = useLeavePorjectAsTeamlead();
  const isSubmitting = leftPorject.isPending;

  const handleSubmit = async () => {
    if (!projectId) {
      onClose();
      return;
    }

    await leftPorject.mutateAsync({
      projectId,
      leftReason: leftReason.trim(),
    });

    onClose();
  };

  const handleCancel = () => {
    setLeftReason("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="card-modal animate-fade-zoom flex flex-col gap-5 rounded-2xl p-6 max-w-md w-full mx-4 border border-gray-700 bg-gray-900">
        <h3 className="text-lg font-semibold  text-center text-white">
          Это действие необратимо!
        </h3>

        <>
          <p className="text-md text-gray-300">
            Прежде чем покинуть проект , объясните причину. Это позволит тимлиду
            и нам лучше понять качество работы всех участников проекта и
            платформы.
          </p>

          <textarea
            title="причина остановки"
            placeholder="Укажите причину приостановки проекта..."
            value={leftReason}
            onChange={(e) => setLeftReason(e.target.value)}
            className="bg-gray-800/50 rounded-lg p-3 text-white placeholder:text-gray-500 border border-gray-700 focus:outline-none focus:border-blue-500 resize-none"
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
    </div>
  );
};

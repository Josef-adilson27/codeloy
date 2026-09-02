"use client";
import { useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import {
  useChangeProjectsStatus,
  useKickOutUser,
} from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useProjects } from "@/contexts/ProjectContext";

type Props = ModalPropsMap["kickOut"] & { onClose: () => void };

export const KickOutProjectModal = ({ memberId, onClose }: Props) => {
  const { activeProject } = useProjects();

  const [kickOutReason, setkickOutReason] = useState<string>("");
console.log(memberId);
  const kickOut = useKickOutUser();
  const handleUserRemoveFromProject = () => {
    kickOut.mutate({
      projectId: activeProject?.id || "",
      developerId: memberId,
      kickOutReason: kickOutReason,
    });
  };

  const changeProjectStatus = useChangeProjectsStatus();
  const isSubmitting = changeProjectStatus.isPending;

  const handleSubmit = async () => {
    handleUserRemoveFromProject();
    setkickOutReason("");
    onClose();
  };

  const handleCancel = () => {
    setkickOutReason("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="card-modal animate-fade-zoom flex flex-col gap-5 rounded-2xl p-6 max-w-md w-full mx-4 border border-gray-700 bg-gray-900">
        <h3 className="text-lg font-semibold  text-center text-white">
          Исключение пользователя!
        </h3>

        <>
          <p className="text-md text-gray-300">
            Прежде чем исключить пользователя, объясните причину. Это позволит
            нам лучше понять качество работы всех учатников платформы.
          </p>

          <textarea
            title="причина остановки"
            placeholder="Укажите причину приостановки проекта..."
            value={kickOutReason}
            onChange={(e) => setkickOutReason(e.target.value)}
            className="bg-gray-800/50 rounded-lg p-3 text-white placeholder:text-gray-500 border border-gray-700 focus:outline-none focus:border-blue-500 resize-none"
            rows={4}
          />
          <small>
            При окончании проекта вы поставите оценку уже сделаной пользователем
            работе.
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
            Исключить
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

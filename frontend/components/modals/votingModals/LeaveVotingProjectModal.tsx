"use client";
import { useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useChangeProjectsStatus } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useLeaveProjectByTemlead } from "@/api/project-votes_api/project_votes.hooks";
import ModalWrapper from "../ModalWrapper";

type Props = ModalPropsMap["leaveVotingProject"] & { onClose: () => void };

export const LeaveVotingProjectAsTeamleadModal = ({
  projectId,
  onClose,
}: Props) => {
  const reasignVotingProject = useLeaveProjectByTemlead();
  const [deleteReason, setDeleteReason] = useState<string>("");

  const handleLeaveVotingProjectAsTeamlead = () => {
    reasignVotingProject.mutateAsync({
      projectId: projectId,
      // reason: deleteReason,
    });
  };

  const changeProjectStatus = useChangeProjectsStatus();
  const isSubmitting = changeProjectStatus.isPending;

  const handleLeaveSubmit = async () => {
    handleLeaveVotingProjectAsTeamlead();
    setDeleteReason("");
    onClose();
  };

  const handleCancel = () => {
    setDeleteReason("");
    onClose();
  };

  return (
    <ModalWrapper onClose={onClose}>
      <div className=" flex flex-col gap-5 rounded-2xl p-6 max-w-md w-full mx-4 ">
        <h3 className="text-lg font-semibold  text-center text-white">
          Покидание голосуемого проекта!
        </h3>
        <>
          <p className="text-md text-gray-300">
            Прежде чем покинуть проект, объясните причину. Это позволит
            голосававшим за проект (если есть) лучше понять что им делать. Им
            будет отправлено уведмление. Например: &quot;Нет времени&quot;
          </p>

          <p>
            {" "}
            Другой тимлид может взять ваш проект и ввести его, и вы не может
            взять его обратно у другого тимлида.
          </p>

          <textarea
            title="причина остановки"
            placeholder="Укажите причину приостановки проекта..."
            value={deleteReason}
            onChange={(e) => setDeleteReason(e.target.value)}
            className="bg-gray-800/50 rounded-lg p-3 text-white placeholder:text-gray-500 border border-gray-700 focus:outline-none focus:border-blue-500 resize-none"
            rows={4}
          />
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

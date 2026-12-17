
"use client";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useLeavePorjectAsTeamlead } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import ModalWrapper from "./ModalWrapper";


import { useState } from "react";
import { PrimaryTextarea } from "../ui/inputs/PrimaryTextarea";
import { PrimaryUserSearchComboBox , UserSearchInputUser } from "../ui/selects/PrimaryUserSearchComboBox";


type Props = ModalPropsMap["leaveProjectAsTeamlead"] & { onClose: () => void };

export const LeaveProjectModalAsTeamlead = ({ onClose }: Props) => {
  const { activeProject } = useAppUserData();
  const projectId = activeProject?.id;

  const [leaveReason, setLeaveReason] = useState("");
  const [newTeamlead, setNewTeamlead] = useState<UserSearchInputUser | null>(
    null,
  );

  const leaveProject = useLeavePorjectAsTeamlead();
  const isSubmitting = leaveProject.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!projectId || !newTeamlead) {
      return;
    }
 
    await leaveProject.mutateAsync({
      projectId,
      leaveReason: leaveReason.trim(),
      newTeamleadId: newTeamlead.id,
    });
    onClose();
  };

  const handleCancel = () => {
    setLeaveReason("");
    setNewTeamlead(null);
    onClose();
  };

  return (
    <ModalWrapper
      title="Покидание проекта"
      desc=" Вы не можете просто покинуть проект — сначала нужно назначить нового
            тимлида. После передачи прав вы останетесь инициатором, но потеряете
            доступ к управлению проектом."
      onClose={onClose}
      className="w-2xl"
    >
      <form
        onSubmit={handleSubmit}
        className=" flex flex-col gap-5 rounded-2xl max-w-2xl w-full "
      >
        <div>
          <label className="block text-xs text-gray-400 mb-1.5">
            Новый тимлид проекта
          </label>
          <PrimaryUserSearchComboBox 
            role="TEAMLEAD"
            value={newTeamlead}
            onChange={setNewTeamlead}
            disabled={isSubmitting}
          />
        </div>
        <PrimaryTextarea
          title="Причина передачи"
          placeholder="Укажите причину передачи проекта..."
          value={leaveReason}
          onChange={(e) => setLeaveReason(e.target.value)}
      
     
        />

        <small className="text-xs text-gray-500 leading-relaxed">
          При передаче проекта текущие данные этого проекта останутся в вашем
          личном кабинете без оценок, с описанием причины и со статусом
          &quot;Передал проект&quot;.
        </small>

        <div className="flex gap-3 mt-2">
          <PrimaryButton
            variant="gray_800"
            className="flex-1"
            type="button"
            onClick={handleCancel}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            variant="danger"
            className="flex items-center gap-2 flex-1"
            type="submit"
            disabled={isSubmitting || !newTeamlead}
            loading={isSubmitting}
          >
            Передать проект
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

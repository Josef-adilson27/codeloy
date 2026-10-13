"use client";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useLeavePorjectAsTeamlead } from "@/api/project/project.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import ModalWrapper from "./ModalWrapper";

import {
  UserSearchInput,
  UserSearchInputUser,
} from "../common/UserSearchInput";
import { useState } from "react";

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
    console.log({
      projectId,
      leaveReason: leaveReason.trim(),
      newTeamleadId: newTeamlead.id,
    });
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
    <ModalWrapper title="Покидание проекта" desc="" onClose={onClose}>
      <div className="">
        <form
          onSubmit={handleSubmit}
          className=" flex flex-col gap-5 rounded-2xl max-w-2xl w-full "
        >
          <p className="text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 leading-relaxed">
            Вы не можете просто покинуть проект — сначала нужно назначить нового
            тимлида. После передачи прав вы останетесь инициатором, но потеряете
            доступ к управлению проектом.
          </p>

          <div>
            <label className="block text-xs text-gray-400 mb-1.5">
              Новый тимлид проекта
            </label>
            <UserSearchInput
              role="TEAMLEAD"
              value={newTeamlead}
              onChange={setNewTeamlead}
              disabled={isSubmitting}
            />
          </div>

          <textarea
            title="Причина передачи"
            placeholder="Укажите причину передачи проекта..."
            value={leaveReason}
            onChange={(e) => setLeaveReason(e.target.value)}
            className="bg-gray-800/50 rounded-lg p-3 text-white placeholder:text-gray-500 border border-gray-700 focus:outline-none focus:border-blue-500 resize-none"
            rows={4}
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
      </div>
    </ModalWrapper>
  );
};

"use client";
import React from "react";
import { InviteProjectModal } from "./InviteProjectModal";
import { CompleteProjectModal } from "./CompleteProjectModal";
import { PauseProjectModal } from "./PauseProjectModal";
import CreateLinkModal from "./CreateLinkModal";
import { LeftProjectModal } from "./LeftProjectModal";
import { KickOutProjectModal } from "./KickOutProjectModal";
import { QuestionsModal } from "./QuestionsModal";
import { CreateTaskModal } from "./CreateTaskModal";
import { ModalKey, useModal } from "@/contexts/ModalContext";
import DeveloperVotingModal from "./DeveloperVotingModal";

export const modalRegistry: Record<ModalKey, React.ComponentType<any>> = {
  invite: InviteProjectModal,
  voting: DeveloperVotingModal,
  complete: CompleteProjectModal,
  pauseProject: PauseProjectModal,
  createLink: CreateLinkModal,
  leftProject: LeftProjectModal,
  kickOut: KickOutProjectModal,
  question: QuestionsModal,
  createTask: CreateTaskModal,
};

const ModalRender = () => {
  const { openModals, closeModal } = useModal();

  return (
    <>
      {(Object.keys(openModals) as ModalKey[]).map((key) => {
        const Component = modalRegistry[key];
        return (
          <Component
            key={key}
            {...openModals[key]}
            onClose={() => closeModal(key)}
          />
        );
      })}
    </>
  );
};

export default ModalRender;
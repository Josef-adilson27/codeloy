/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { InviteProjectModal } from "./InviteProjectModal/InviteProjectModal";
import { CompleteProjectModal } from "./CompleteProjectModal";
import { PauseProjectModal } from "./PauseProjectModal";
import CreateLinkModal from "./CreateLinkModal";
import { LeaveProjectModalAsDeveloper } from "./LeaveProjectModal";
import { KickOutProjectModal } from "./KickOutProjectModal";
import { QuestionsModal } from "./QuestionsModal";
import { CreateTaskModal } from "./tasks/CreateTaskModal";
import { ModalKey, useModal } from "@/contexts/ModalContext";
import DeveloperVotingModal from "./votingModals/DeveloperVotingModal";
import ConfirmAccountDeletingModal from "./ConfirmAccountDeletingModal";
import { LeaveVotingProjectAsTeamleadModal } from "./votingModals/LeaveVotingProjectModal";
import { CreateProjectOnVoteModal } from "./votingModals/CreateProjectOnVoteModal";
import { LeaveProjectModalAsTeamlead } from "./LeaveProjectModalAsTeamlead";
import { EditTaskModal } from "./tasks/EditTaskModal";
import { ExperienceFormModal } from "./ExperienceFormModal";
import YouTubeVideoAddModal from "./YouTubeVideoAddModal";
import PersonalProjectModal from "./PersonalProjectModal";
import { ArticleFormModal } from "./ArticleFormModal";
import { IdeaFormModal } from "./ideas/IdeaFormModal";
import { IdeaDetailModal } from "./ideas/IdeaDetailModal";




export const modalRegistry: Record<ModalKey, React.ComponentType<any>> = {
  invite: InviteProjectModal,
  voting: DeveloperVotingModal,
  createProjectOnVote: CreateProjectOnVoteModal,
  leaveVotingProject: LeaveVotingProjectAsTeamleadModal,
  confirmAccountDeleting: ConfirmAccountDeletingModal,
  complete: CompleteProjectModal,
  pauseProject: PauseProjectModal,
  createLink: CreateLinkModal,
  leaveProjectAsDeveloper: LeaveProjectModalAsDeveloper,
  leaveProjectAsTeamlead: LeaveProjectModalAsTeamlead,
  ideaFormModal: IdeaFormModal,
  ideaDetailModal:IdeaDetailModal,
  kickOut: KickOutProjectModal,
  articleFormModal:ArticleFormModal,
  question: QuestionsModal,
  createTask: CreateTaskModal,
  editTask: EditTaskModal,
  experienceFormModal:ExperienceFormModal,
  youTubeVideoAddModal:YouTubeVideoAddModal,
  personalProjectModal:PersonalProjectModal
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

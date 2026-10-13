// components/bounty/BountyCard.tsx
"use client";

import { useRef, useState } from "react";
import {
  FiUsers,
  FiClock,
  FiUserPlus,
  FiCheckCircle,
  FiAlertTriangle,
  FiTrendingUp,
} from "react-icons/fi";

import ForCertainRole from "../../common/ForCertainRole";

import { VotingProject } from "@/api/project_votes_api/types/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";
import {
  useGiveVote,
  useLeaveProjectByInitator,
  useLeaveProjectByTemlead,
  useRemoveVote,
  useRestoreProjectFromArchive,
  useTakeProjectByInitator,
  useTakeProjectByTemlead,
} from "@/api/project_votes_api/project_votes.hooks";
import { CommentsSection } from "./comments/CommentsSection";
import { ActionButtons } from "./ActionButtons";
import { ParticipantsList } from "./ParticipantsList";

import TechStackList from "@/components/user_profile/profiles/TechStackList";
import { AuthorInfo } from "./AuthorInfo";
import { ProjectDescription } from "./ProjectDescription";
import {
  useCreateComment,
  useDeleteComment,
  useProjectCommentsById,
} from "@/api/project_votes_api/chat/project_votes_comments.hooks";

export const VotesCard = ({
  votingProject,
}: {
  votingProject: VotingProject;
}) => {
  const { user } = useAppUserData();
  const { openModal } = useModal();

  const [isExpanded, setIsExpanded] = useState(false);

  const initiator = votingProject.initiator;

  const handleModalUpdate = () => {};

  const restoreFromArchive = useRestoreProjectFromArchive();

  const handleRestoreFromArchive = (projectId: string) => {
    restoreFromArchive.mutateAsync({ projectId });
  };

  const removeVote = useRemoveVote();
  const handleRemoveVote = (projectId: string) => {
    removeVote.mutateAsync({ projectId });
  };

  const giveVote = useGiveVote();
  const handleGiveVote = (projectId: string) => {
    giveVote.mutateAsync({ projectId });
  };

  const handlLeaveProjectByTemleadModal = (projectId: string) => {
    openModal("leaveVotingProject", { projectId });
  };

  const takeProjectByTemlead = useTakeProjectByTemlead();
  const handleTakeProjectByTeamlead = (projectId: string) => {
    takeProjectByTemlead.mutateAsync({ projectId });
  };

  const takeProjectByInitiator = useTakeProjectByInitator();
  const handleTakeProjectByInitiator = (projectId: string) => {
    takeProjectByInitiator.mutateAsync({ projectId });
  };

  const leaveProjectByInitiator = useLeaveProjectByInitator();
  const handleLeaveProjectByInitiator = (projectId: string) => {
    leaveProjectByInitiator.mutateAsync({ projectId });
  };

  const createProjectModal = () => {
    console.log("sdsd");
    openModal("createProjectOnVote", { votingProject: votingProject });
  };

  const getTimeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return "только что";
    if (hours < 24) return `${hours} ч. назад`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} д. назад`;
    return new Date(date).toLocaleDateString("ru-RU");
  };

  const displayParticipants = votingProject.votesList || [];

  // Было useGetProjectCommentsById — такого хука не существует, был
  // объявлен useProjectCommentsById. Плюс исправлена переменная comments.
  const { data: comments } = useProjectCommentsById(votingProject.id);

  const createComment = useCreateComment();

  const handleSubmitComment = (
    projectId: string,
    text: string,
    parentId?: string,
  ) => {
    createComment.mutateAsync({ projectId, text, parentId });
  };

  const deleteComment = useDeleteComment();
  const handleDeleteComment = (commentId: string) => {
    deleteComment.mutateAsync(commentId);
  };

  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-5 hover:border-gray-600/50  ">
      <div className="flex flex-col md:flex-row md:items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            {votingProject.initiator && (
              <AuthorInfo
                votingProject={votingProject}
                initiator={initiator}
                getTimeAgo={getTimeAgo}
              />
            )}
          </div>

          <TechStackList techStack={votingProject.techStack} />

          <ProjectDescription
            description={votingProject.description}
            isExpanded={isExpanded}
            setIsExpanded={setIsExpanded}
          />

          {displayParticipants.length > 0 && (
            <ParticipantsList displayParticipants={displayParticipants} />
          )}
        </div>

        <ActionButtons
          createProjectModal={createProjectModal}
          votingProject={votingProject}
          currentUser={user}
          handleGiveVote={handleGiveVote}
          handleRemoveVote={handleRemoveVote}
          handleTakeAsInitiator={handleTakeProjectByInitiator}
          handleLeaveAsInitiator={handleLeaveProjectByInitiator}
          handleLeaveAsTeamlead={handlLeaveProjectByTemleadModal}
          handleTakeAsTeamlead={handleTakeProjectByTeamlead}
          handleRestoreFromArchive={handleRestoreFromArchive}
        />
      </div>
      <CommentsSection
        projectId={votingProject.id}
        comments={comments}
        currentUserId={user.id}
        onSubmitComment={handleSubmitComment}
        onDeleteComment={handleDeleteComment}
      />
    </div>
  );
};

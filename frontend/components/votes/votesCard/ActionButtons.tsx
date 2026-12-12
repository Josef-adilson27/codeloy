"use client";

import type { User } from "@/api/auth/types";
import type { VotingProject } from "@/api/project-votes_api/types";

interface ActionButtonsProps {
  createProjectModal: () => void;
  votingProject: VotingProject;
  currentUser: User;
  isPending?: boolean;
  handleGiveVote: (projectId: string) => void;
  handleRemoveVote: (projectId: string) => void;
  handleTakeProject: (projectId: string) => void;
  handleLeaveProject: (projectId: string) => void;
  handleRestoreFromArchive: (projectId: string) => void;
}

const btnBase =
  "min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-medium transition inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
const btnNeutral = `${btnBase} bg-white/[0.05] text-gray-200 border border-white/10 hover:bg-white/[0.1] hover:text-white`;
const btnPrimary = `${btnBase} bg-blue-500/15 text-blue-300 border border-blue-500/30 hover:bg-blue-500/25`;
const btnSuccess = `${btnBase} bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25`;
const btnDanger = `${btnBase} bg-rose-500/10 text-rose-300 border border-rose-500/25 hover:bg-rose-500/20`;

export const ActionButtons = ({
  createProjectModal,
  votingProject,
  currentUser,
  isPending = false,
  handleGiveVote,
  handleRemoveVote,
  handleTakeProject,
  handleLeaveProject,
  handleRestoreFromArchive,
}: ActionButtonsProps) => {
  const isInitiator =
    votingProject.initiatorId === currentUser.id ||
    votingProject.initiator?.id === currentUser.id;

  const isVotedParticipant = Boolean(
    votingProject.votesList?.some((vote) => vote.userId === currentUser.id),
  );

  if (votingProject.status === "LAUNCHED") {
    return null;
  }

  if (votingProject.status === "ARCHIVED") {
    if (!isInitiator && currentUser.role !== "ADMIN") return null;
    return (
      <button
        type="button"
        disabled={isPending}
        onClick={() => handleRestoreFromArchive(votingProject.id)}
        className={btnPrimary}
      >
        Вернуть из архива
      </button>
    );
  }

  if (currentUser.role === "TEAMLEAD") {
    if (isVotedParticipant) {
      return (
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            disabled={isPending}
            onClick={createProjectModal}
            className={btnSuccess}
          >
            Начать проект
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleLeaveProject(votingProject.id)}
            className={btnDanger}
          >
            Покинуть
          </button>
        </div>
      );
    }

    if (votingProject.status === "OPEN_FOR_TEAMLEAD") {
      return (
        <button
          type="button"
          disabled={isPending}
          onClick={() => handleTakeProject(votingProject.id)}
          className={btnPrimary}
        >
          Взять проект
        </button>
      );
    }

    if (votingProject.status === "PICKED_BY_TEAMLEAD") {
      return (
        <button type="button" disabled className={btnNeutral}>
          Взято другим тимлидом
        </button>
      );
    }

    return null;
  }

  if (currentUser.role === "DEVELOPER") {
    if (isVotedParticipant) {
      return (
        <button
          type="button"
          disabled={isPending}
          onClick={() => handleRemoveVote(votingProject.id)}
          aria-pressed="true"
          className={btnSuccess}
        >
          Вы участвуете
        </button>
      );
    }

    return (
      <button
        type="button"
        disabled={isPending}
        onClick={() => handleGiveVote(votingProject.id)}
        aria-pressed="false"
        className={btnPrimary}
      >
        Голосовать
      </button>
    );
  }

  return null;
};
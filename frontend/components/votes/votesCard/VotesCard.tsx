"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiEdit2,
  FiMessageSquare,
  FiTrash2,
} from "react-icons/fi";
import type { VotingProject } from "@/api/project-votes_api/types";
import {
  useDeleteVotingProject,
  useGiveVote,
  useRemoveVote,
  useRestoreProjectFromArchive,
  useTakeProjectByTemlead,
} from "@/api/project-votes_api/project_votes.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";
import { getVoteCount, getVoteTitle } from "../constants";
import { ActionButtons } from "./ActionButtons";
import { AuthorInfo } from "./AuthorInfo";
import { ParticipantsList } from "./ParticipantsList";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";

interface VotesCardProps {
  votingProject: VotingProject;
  onTechClick?: (tech: string) => void;
  selectedTechStack?: string[];
}

export const VotesCard = ({
  votingProject,
  onTechClick,
  selectedTechStack = [],
}: VotesCardProps) => {
  const { user } = useAppUserData();
  const { openModal } = useModal();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const deleteVote = useDeleteVotingProject();
  const restoreFromArchive = useRestoreProjectFromArchive();
  const removeVote = useRemoveVote();
  const giveVote = useGiveVote();
  const takeProjectByTeamlead = useTakeProjectByTemlead();

  const isActionPending =
    deleteVote.isPending ||
    restoreFromArchive.isPending ||
    removeVote.isPending ||
    giveVote.isPending ||
    takeProjectByTeamlead.isPending;

  const canManage =
    (user?.id === votingProject.initiatorId ||
      user?.id === votingProject.initiator?.id ||
      user?.role === "ADMIN") &&
    votingProject.status !== "LAUNCHED";

  const title = getVoteTitle(votingProject);
  const displayParticipants = votingProject.votesList ?? [];
  const votesCount = getVoteCount(votingProject);
  const commentsCount = votingProject.comments?.length ?? 0;

  const visibleTech = votingProject.techStack.slice(0, 4);
  const extraTechCount = Math.max(
    0,
    votingProject.techStack.length - visibleTech.length,
  );

  return (
    <article className="h-full rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] hover:border-white/15 transition-colors overflow-hidden flex flex-col">
      <div className="flex-1 p-5 flex flex-col gap-3.5 min-h-0">
        {/* Author & Owner Controls */}
        <div className="flex items-center justify-between gap-3 h-10 shrink-0">
          <AuthorInfo
            votingProject={votingProject}
            initiator={votingProject.initiator}
          />

          {canManage && (
            <div className="flex items-center gap-1 shrink-0 h-8">
              {confirmDelete ? (
                <div className="flex items-center gap-1.5 text-xs">
                  <button
                    type="button"
                    disabled={deleteVote.isPending}
                    onClick={() => deleteVote.mutate(votingProject.id)}
                    className="h-8 px-2.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
                  >
                    {deleteVote.isPending ? "..." : "Удалить"}
                  </button>
                  <button
                    type="button"
                    disabled={deleteVote.isPending}
                    onClick={() => setConfirmDelete(false)}
                    className="h-8 px-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer whitespace-nowrap"
                  >
                    Отмена
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href={`/profile/votes/${votingProject.id}/edit`}
                    aria-label="Редактировать заявку"
                    title="Редактировать"
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition"
                  >
                    <FiEdit2 className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    aria-label="Удалить заявку"
                    title="Удалить"
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Fixed 2-line Title + 3-line Description */}
        <div className="space-y-2 shrink-0">
          <Link
            href={`/profile/votes/${votingProject.id}`}
            className="block group"
          >
            <h3 className="text-[17px] font-semibold text-white group-hover:text-blue-400 leading-6 line-clamp-2 h-12 transition-colors">
              {title}
            </h3>
          </Link>
          <p className="text-sm text-gray-300 leading-[1.375rem] line-clamp-3 h-[4.125rem] break-words">
            {votingProject.description}
          </p>
        </div>

        <CardTechStackList techStack={votingProject.techStack} />

        {/* Participants & Details Link Row */}
        <div className="flex items-center justify-between gap-2 min-h-[32px] shrink-0">
          <ParticipantsList
            displayParticipants={displayParticipants}
            votesCount={votesCount}
          />

          <Link
            href={`/profile/votes/${votingProject.id}`}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition whitespace-nowrap shrink-0"
          >
            <span>Подробнее</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Role Action Bar */}
        {votingProject.status !== "LAUNCHED" && (
          <div className="border-t border-white/[0.08] pt-3 shrink-0 min-h-[46px] flex items-center">
            <ActionButtons
              createProjectModal={() =>
                openModal("createProjectOnVote", { votingProject })
              }
              votingProject={votingProject}
              currentUser={user}
              isPending={isActionPending}
              handleGiveVote={(id) => giveVote.mutateAsync({ projectId: id })}
              handleRemoveVote={(id) =>
                removeVote.mutateAsync({ projectId: id })
              }
              handleTakeProject={(id) =>
                takeProjectByTeamlead.mutateAsync({ projectId: id })
              }
              handleLeaveProject={(id) =>
                openModal("leaveVotingProject", { projectId: id })
              }
              handleRestoreFromArchive={(id) =>
                restoreFromArchive.mutateAsync({ projectId: id })
              }
            />
          </div>
        )}

        {/* Fixed-Height Comments Link Footer */}
        <div className="mt-auto border-t border-white/[0.08] pt-3 shrink-0">
          <Link
            href={`/profile/votes/${votingProject.id}#comments`}
            className="group/comments flex w-full items-center justify-between h-6 text-xs text-gray-400 hover:text-gray-200 transition"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <FiMessageSquare className="w-4 h-4 text-gray-500 group-hover/comments:text-blue-400 transition-colors" />
              <span>Комментарии</span>
              <span className="tabular-nums text-gray-400">
                · {commentsCount}
              </span>
            </span>
            <span className="text-gray-500 group-hover/comments:text-blue-300 transition-colors">
              Обсудить
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
};

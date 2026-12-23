"use client";

import type { VotingProject } from "@/api/project-votes/types";
import {
  useDeleteVotingProject,
  useGiveVote,
  useRemoveVote,
  useRestoreProjectFromArchive,
  useTakeProjectByTemlead,
} from "@/api/project-votes/project_votes.hooks";
import { EntityCard } from "@/components/common/EntityCard";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";
import { formatDate } from "@/helpers/helpers";
import { VOTE_STATUS_META, getVoteCount, getVoteTitle } from "../constants";
import { ActionButtons } from "./ActionButtons";
import { ParticipantsList } from "./ParticipantsList";

interface VotesCardProps {
  votingProject: VotingProject;
  onTechClick?: (tech: string) => void;
  selectedTechStack?: string[];
}

export const VotesCard = ({ votingProject }: VotesCardProps) => {
  const { user } = useAppUserData();
  const { openModal } = useModal();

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
  const statusMeta = VOTE_STATUS_META[votingProject.status];
  const authorId =
    votingProject.initiator?.id || votingProject.initiatorId || "";

  return (
    <EntityCard
      author={{
        id: authorId || null,
        name: votingProject.initiator?.name,
        avatar: votingProject.initiator?.avatar,
        metaItems: [
          formatDate(votingProject.createdAt),
          <span key="status" className={statusMeta.textClass}>
            {statusMeta.label}
          </span>,
        ],
      }}
      ownerActions={{
        canManage,
        editHref: `/profile/votes/${votingProject.id}/edit`,
        editAriaLabel: "Редактировать заявку",
        onDelete: () => deleteVote.mutate(votingProject.id),
        deleteAriaLabel: "Удалить заявку",
        isDeleting: deleteVote.isPending,
      }}
      title={title}
      titleHref={`/profile/votes/${votingProject.id}`}
      description={votingProject.description}
      middleSlot={<CardTechStackList techStack={votingProject.techStack} />}
      actionsRowStart={
        <ParticipantsList
          displayParticipants={displayParticipants}
          votesCount={votesCount}
        />
      }
      detailsLink={{
        href: `/profile/votes/${votingProject.id}`,
        label: "Подробнее",
      }}
      sections={
        votingProject.status !== "LAUNCHED"
          ? [
              {
                id: "actions",
                className: "min-h-[46px] flex items-center",
                content: (
                  <ActionButtons
                    createProjectModal={() =>
                      openModal("createProjectOnVote", { votingProject })
                    }
                    votingProject={votingProject}
                    currentUser={user}
                    isPending={isActionPending}
                    handleGiveVote={(id) =>
                      giveVote.mutateAsync({ projectId: id })
                    }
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
                ),
              },
            ]
          : []
      }
      commentsFooter={{
        href: `/profile/votes/${votingProject.id}#comments`,
        count: commentsCount,
      }}
    />
  );
};

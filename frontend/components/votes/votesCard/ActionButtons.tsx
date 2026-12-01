import { User } from "@/api/auth/types";
import { VotingProject } from "@/api/project-votes_api/types/types";

interface ActionButtonsProps {
  createProjectModal: () => void;
  votingProject: VotingProject;
  currentUser: User;
  handleGiveVote: (projectId: string) => void;
  handleRemoveVote: (projectId: string) => void;
  handleTakeAsInitiator: (projectId: string) => void;
  handleLeaveAsInitiator: (projectId: string) => void;
  handleTakeAsTeamlead: (projectId: string) => void;
  handleLeaveAsTeamlead: (projectId: string) => void;
  handleRestoreFromArchive: (projectId: string) => void;
}

const btnBase =
  "px-4 py-2 rounded-lg text-sm font-medium transition flex items-center justify-center gap-1.5 min-w-[120px]";
const btnDanger = `${btnBase} bg-red-700/30 text-gray-300 border border-red-700 hover:bg-red-700/50`;
const btnNeutral = `${btnBase} bg-gray-700/30 text-gray-300 border border-gray-700 hover:bg-gray-700/50 disabled:opacity-50 disabled:cursor-not-allowed`;
const btnSuccess = `${btnBase} bg-emerald-700/30 text-emerald-300 border border-emerald-700 hover:bg-emerald-700/50`;

export const ActionButtons = ({
  createProjectModal,
  votingProject,
  currentUser,
  handleGiveVote,
  handleRemoveVote,
  handleTakeAsTeamlead,
  handleLeaveAsTeamlead,
  handleTakeAsInitiator,
  handleLeaveAsInitiator,
  handleRestoreFromArchive
}: ActionButtonsProps) => {
  const canBeTakenByTeamlead =
    currentUser.role === "TEAMLEAD" &&
    votingProject.status === "OPEN_FOR_TEAMLEAD";

  const canNotBeTakenByTeamlead =
    currentUser.role === "TEAMLEAD" &&
    votingProject.status === "PICKED_BY_TEAMLEAD";

  const isInitiator = votingProject.initiator?.id === currentUser.id;

  // При создании проекта инициатор автоматически голосует за проект
  const isVotedParticipant = votingProject.votesList?.some(
    (vote) => vote.userId === currentUser.id,
  );

  if (votingProject.status === "ARCHIVED") {
    if (!isInitiator) return null;
    return (
      <button onClick={() => handleRestoreFromArchive(votingProject.id)} className={btnNeutral}>
        Вернуть из архива
      </button>
    );
  }
  
  if (currentUser.role === "TEAMLEAD") {
    // Тимлид уже участвует (проголосовал — как инициатор своей заявки
    // или как тот, кто присоединился к чужой): можно покинуть или стартовать
    if (isVotedParticipant) {
      const onLeave = isInitiator
        ? handleLeaveAsInitiator
        : handleLeaveAsTeamlead;

      return (
        <div>
          <button
            onClick={() => onLeave(votingProject.id)}
            className={btnDanger}
          >
            Покинуть
          </button>
          <button onClick={createProjectModal} className={btnNeutral}>
            Начать
          </button>
        </div>
      );
    }

    // Тимлид ещё не участвует — проект свободен и его можно взять
    if (canBeTakenByTeamlead) {
      const onTake = isInitiator ? handleTakeAsInitiator : handleTakeAsTeamlead;

      return (
        <button onClick={() => onTake(votingProject.id)} className={btnDanger}>
          Взять
        </button>
      );
    }

    // Проект уже взят другим тимлидом
    if (canNotBeTakenByTeamlead) {
      return (
        <button disabled className={btnDanger}>
          Взято
        </button>
      );
    }

    return null;
  }

  if (currentUser.role === "DEVELOPER") {
    if (isVotedParticipant) {
      return (
        <button
          onClick={() => handleRemoveVote(votingProject.id)}
          className={btnSuccess}
        >
          Проголосовано
        </button>
      );
    }

    return (
      <button
        onClick={() => handleGiveVote(votingProject.id)}

        className={btnNeutral}
      >
        Голосовать
      </button>
    );
  }

  return null;
};

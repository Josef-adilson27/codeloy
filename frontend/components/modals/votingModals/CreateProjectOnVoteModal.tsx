// CreateProjectOnVoteModal.tsx
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FiX, FiCheck, FiUsers, FiLink } from "react-icons/fi";
import { VotingProject } from "@/api/project-votes_api/types/types";
import { useLaunchProjectFromVote } from "@/api/project-votes_api/project_votes.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "../ModalWrapper";

const launchProjectSchema = z.object({
  projectUrl: z.string("Введите url ссылку "),
});

type LaunchProjectFormData = z.infer<typeof launchProjectSchema>;

interface Participant {
  userId: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
}

interface Props {
  votingProject: VotingProject;
  onClose: () => void;
}

export const CreateProjectOnVoteModal = ({ votingProject, onClose }: Props) => {
  const launchProject = useLaunchProjectFromVote();
  const { user } = useAppUserData();

  const participantWithOutTeamlead: Participant[] =
    votingProject.votesList.filter((p) => p.user.id !== user.id) || [];

  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(participantWithOutTeamlead.map((p) => p.userId)), // по умолчанию выбраны все
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LaunchProjectFormData>({
    resolver: zodResolver(launchProjectSchema),
    defaultValues: { projectUrl: "" },
  });

  const toggleParticipant = (userId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }
      return next;
    });
  };

  const selectAll = () => {
    setSelectedIds(new Set(participantWithOutTeamlead.map((p) => p.userId)));
  };

  const deselectAll = () => {
    setSelectedIds(new Set());
  };

  const handleClose = () => {
    onClose();
  };

  const onSubmit = async (data: LaunchProjectFormData) => {
    const acceptedIds = Array.from(selectedIds);
    const rejectedIds = participantWithOutTeamlead
      .map((p) => p.userId)
      .filter((id) => !selectedIds.has(id));

    await launchProject.mutateAsync({
      votingProjectId: votingProject.id,
      projectUrl: data.projectUrl,
      acceptedDeveloperIds: acceptedIds,
      rejectedDeveloperIds: rejectedIds,
    });
    onClose();
  };

  const noOneSelected = selectedIds.size === 0;

  return (
    <ModalWrapper title="🚀 Запустить проект" desc="" onClose={onClose}>
      <div className="max-w-2xl w-full mx-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition p-1"
            type="button"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Ссылка на проект */}
          <div>
            <label className="text-xs text-gray-400 mb-1 flex items-center gap-1.5">
              <FiLink className="w-3.5 h-3.5" />
              Url ссылка на проект
            </label>
            <input
              {...register("projectUrl")}
              type="text"
              placeholder="profile/search/project/id"
              className="
                w-full bg-gray-900/60 border border-gray-700/40 rounded-lg
                px-3 py-2 text-sm text-gray-200 placeholder-gray-500
                focus:outline-none focus:border-blue-500/50 transition
              "
            />
            {errors.projectUrl && (
              <p className="text-xs text-red-400 mt-1">
                {errors.projectUrl.message}
              </p>
            )}
          </div>

          {/* Список участников */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-gray-400 flex items-center gap-1.5">
                <FiUsers className="w-3.5 h-3.5" />
                Участники ({selectedIds.size} из{" "}
                {participantWithOutTeamlead.length})
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={selectAll}
                  className="text-[11px] text-blue-400 hover:text-blue-300 transition"
                >
                  Выбрать всех
                </button>
                <span className="text-gray-600">|</span>
                <button
                  type="button"
                  onClick={deselectAll}
                  className="text-[11px] text-gray-500 hover:text-gray-300 transition"
                >
                  Снять всех
                </button>
              </div>
            </div>

            {participantWithOutTeamlead.length === 0 ? (
              <p className="text-xs text-gray-500 italic py-2">
                Пока никто не проголосовал за этот проект
              </p>
            ) : (
              <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
                {participantWithOutTeamlead.map((p) => {
                  const isSelected = selectedIds.has(p.userId);
                  return (
                    <button
                      type="button"
                      key={p.userId}
                      onClick={() => toggleParticipant(p.userId)}
                      className={`
                        w-full flex items-center gap-2.5 px-3 py-2 rounded-lg border transition text-left
                        ${
                          isSelected
                            ? "bg-emerald-500/10 border-emerald-500/30"
                            : "bg-gray-900/40 border-gray-700/30 hover:border-gray-600/50"
                        }
                      `}
                    >
                      <img
                        src={p.user.avatar || "/default-avatar.png"}
                        alt={p.user.name}
                        className="w-7 h-7 rounded-full object-cover border border-gray-600 shrink-0"
                      />
                      <span className="flex-1 text-sm text-gray-200 truncate">
                        {p.user.name}
                      </span>
                      <div
                        className={`
                          w-5 h-5 rounded-full flex items-center justify-center border shrink-0
                          ${
                            isSelected
                              ? "bg-emerald-500 border-emerald-500"
                              : "border-gray-600"
                          }
                        `}
                      >
                        {isSelected && (
                          <FiCheck className="w-3 h-3 text-white" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {noOneSelected && (
            <p className="text-xs text-amber-400/80">
              Вы никого не выбрали — проект запустится без команды
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="
                px-4 py-2 rounded-lg text-sm font-medium transition
                bg-gray-700/30 text-gray-300 border border-gray-700 hover:bg-gray-700/50
              "
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="
                px-4 py-2 rounded-lg text-sm font-medium transition
                bg-blue-600/80 text-white border border-blue-500 hover:bg-blue-600
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {isSubmitting ? "Отправляем..." : "Отправить ссылку"}
            </button>
          </div>
        </form>
      </div>
    </ModalWrapper>
  );
};

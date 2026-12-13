"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FiCheck, FiLink, FiUsers } from "react-icons/fi";
import { z } from "zod";
import { useLaunchProjectFromVote } from "@/api/project-votes_api/project_votes.hooks";
import type { VotingProject } from "@/api/project-votes_api/types";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "../ModalWrapper";
import Link from "next/link";
import { useModal } from "@/contexts/ModalContext";
import { useRouter } from "next/navigation";

const launchProjectSchema = z.object({
  projectUrl: z.string().trim().min(1, "Введите ссылку на созданный проект"),
});

type LaunchProjectFormData = z.infer<typeof launchProjectSchema>;

interface Props {
  votingProject: VotingProject;
  onClose: () => void;
}

export const CreateProjectOnVoteModal = ({ votingProject, onClose }: Props) => {
  const launchProject = useLaunchProjectFromVote();
  const { user } = useAppUserData();

  const participantsWithoutTeamlead = (votingProject.votesList ?? []).filter(
    (p) => p.userId !== user.id && p.user?.id !== user.id,
  );

  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(participantsWithoutTeamlead.map((p) => p.userId)),
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LaunchProjectFormData>({
    resolver: zodResolver(launchProjectSchema),
    defaultValues: { projectUrl: "" },
  });

  const isPending = isSubmitting || launchProject.isPending;

  const toggleParticipant = (userId: string) => {
    if (isPending) return;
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
    setSelectedIds(new Set(participantsWithoutTeamlead.map((p) => p.userId)));
  };

  const deselectAll = () => {
    setSelectedIds(new Set());
  };

  const onSubmit = async (data: LaunchProjectFormData) => {
    const acceptedIds = Array.from(selectedIds);
    const rejectedIds = participantsWithoutTeamlead
      .map((p) => p.userId)
      .filter((id) => !selectedIds.has(id));

    await launchProject.mutateAsync({
      votingProjectId: votingProject.id,
      projectUrl: data.projectUrl.trim(),
      acceptedDeveloperIds: acceptedIds,
      rejectedDeveloperIds: rejectedIds,
    });
    onClose();
  };

  const router = useRouter();

  const noOneSelected = selectedIds.size === 0;
  const { closeModal } = useModal();

  const referenceToProjectCreate = () => {
    closeModal("createProjectOnVote");
    router.push("/profile/create_project");
  };

  return (
    <ModalWrapper
      title="Отправка приглашений на проект"
      desc={
        <>
          <button
            onClick={referenceToProjectCreate}
            className="text-blue-400 hover:underline"
          >
            Создайте проект
          </button>{" "}
          на основе данного голосуемого проекта, укажите ссылку на созданный
          проект и выберите участников из голосования. Текущий голосуемый проект
          будет закрыт и отмечен как начатый.
        </>
      }
      onClose={onClose}
      className="max-w-3xl "
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-1">
        {/* Project URL */}
        <div className="space-y-1.5">
          <label
            htmlFor="launch-project-url"
            className="text-xs font-medium text-gray-300 flex items-center gap-1.5"
          >
            <FiLink className="w-3.5 h-3.5 text-gray-400" />
            <span>Введите ссылку на созданный на проект</span>
          </label>
          <PrimaryInput
            id="launch-project-url"
            type="text"
            disabled={isPending}
            error={errors.projectUrl?.message}
            placeholder=""
            {...register("projectUrl")}
            className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
          />
        </div>

        {/* Participants List */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-gray-300 flex items-center gap-1.5 tabular-nums">
              <FiUsers className="w-3.5 h-3.5 text-gray-400" />
              <span>
                Участники ({selectedIds.size} из{" "}
                {participantsWithoutTeamlead.length})
              </span>
            </span>

            {participantsWithoutTeamlead.length > 0 && (
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={selectAll}
                  disabled={isPending}
                  className="text-blue-400 hover:text-blue-300 transition cursor-pointer"
                >
                  Выбрать всех
                </button>
                <span className="text-gray-600" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={deselectAll}
                  disabled={isPending}
                  className="text-gray-400 hover:text-gray-200 transition cursor-pointer"
                >
                  Снять всех
                </button>
              </div>
            )}
          </div>

          {participantsWithoutTeamlead.length === 0 ? (
            <p className="text-xs text-gray-500 py-2">
              Пока никто не проголосовал за этот проект.
            </p>
          ) : (
            <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
              {participantsWithoutTeamlead.map((p) => {
                const isSelected = selectedIds.has(p.userId);
                const name = p.user?.name || "Участник";

                return (
                  <button
                    type="button"
                    key={p.userId}
                    disabled={isPending}
                    onClick={() => toggleParticipant(p.userId)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border transition text-left cursor-pointer ${
                      isSelected
                        ? "bg-emerald-500/10 border-emerald-500/30"
                        : "bg-white/[0.02] border-white/[0.08] hover:border-white/20"
                    }`}
                  >
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
                      {p.user?.avatar ? (
                        <Image
                          src={p.user.avatar}
                          alt={name}
                          width={28}
                          height={28}
                          className="w-full h-full object-cover"
                          unoptimized
                        />
                      ) : (
                        <span className="text-[10px] font-semibold text-gray-300">
                          {(name[0] || "U").toUpperCase()}
                        </span>
                      )}
                    </div>
                    <span className="flex-1 text-sm text-gray-200 truncate">
                      {name}
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                        isSelected
                          ? "bg-emerald-500 border-emerald-500"
                          : "border-gray-600"
                      }`}
                    >
                      {isSelected && <FiCheck className="w-3 h-3 text-white" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {noOneSelected && (
          <p className="text-xs text-amber-300/90">
            Участники не выбраны — проект запустится без приглашения команды.
          </p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            disabled={isPending}
            onClick={onClose}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton type="submit" disabled={isPending} loading={isPending}>
            Отправить приглашения
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

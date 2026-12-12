"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft, FiEdit2, FiTrash2, FiUsers } from "react-icons/fi";
import {
  useDeleteVotingProject,
  useGetVotingProjectById,
  useGiveVote,
  useRemoveVote,
  useRestoreProjectFromArchive,
  useTakeProjectByTemlead,
} from "@/api/project-votes_api/project_votes.hooks";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";
import { formatDate, getRoleText } from "@/helpers/helpers";
import {
  VOTE_STATUS_META,
  getVoteCount,
  getVoteTitle,
  pluralizeRu,
} from "./constants";
import { VoteComments } from "./VoteComments";
import { ActionButtons } from "./votesCard/ActionButtons";

interface VoteDynamicPageContainerProps {
  voteId: string;
}

export const VoteDynamicPageContainer = ({
  voteId,
}: VoteDynamicPageContainerProps) => {
  const router = useRouter();
  const { user } = useAppUserData();
  const { openModal } = useModal();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const {
    data: vote,
    isLoading,
    isError,
    refetch,
  } = useGetVotingProjectById(voteId);

  const deleteVote = useDeleteVotingProject();
  const restoreFromArchive = useRestoreProjectFromArchive();
  const removeVote = useRemoveVote();
  const giveVote = useGiveVote();
  const takeProjectByTeamlead = useTakeProjectByTemlead();

  if (isLoading) {
    return <SkeletonFactory type="votes.detail" />;
  }

  if (isError || !vote) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10 space-y-4">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить заявку на голосование. Возможно, она была
            удалена или ссылка устарела.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => refetch()}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer whitespace-nowrap"
            >
              Повторить
            </button>
            <Link
              href="/profile/votes"
              className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm text-gray-200 transition whitespace-nowrap"
            >
              К списку заявок
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isActionPending =
    deleteVote.isPending ||
    restoreFromArchive.isPending ||
    removeVote.isPending ||
    giveVote.isPending ||
    takeProjectByTeamlead.isPending;

  const canManage =
    (user?.id === vote.initiatorId ||
      user?.id === vote.initiator?.id ) &&
    vote.status !== "LAUNCHED";

  const title = getVoteTitle(vote);
  const statusMeta = VOTE_STATUS_META[vote.status];
  const votesCount = getVoteCount(vote);
  const commentsCount = vote.comments?.length ?? 0;
  const participants = vote.votesList ?? [];

  const initiatorId = vote.initiator?.id || vote.initiatorId || "";
  const initiatorName = vote.initiator?.name || "Участник";
  const initiatorRoleLabel = getRoleText(vote.initiator?.role ?? "");
  const createdLabel = formatDate(vote.createdAt);
  const updatedLabel = formatDate(vote.updatedAt);

  const handleDelete = async () => {
    await deleteVote.mutateAsync(vote.id);
    router.push("/profile/votes");
  };

  return (
    <div className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6">
      {/* Top Navigation & Owner Controls */}
      <div className="flex items-center justify-between gap-3 flex-wrap">


        {canManage && (
          <div className="flex items-center gap-2 shrink-0">
            {confirmDelete ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">Удалить заявку?</span>
                <button
                  type="button"
                  disabled={deleteVote.isPending}
                  onClick={handleDelete}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition cursor-pointer whitespace-nowrap"
                >
                  {deleteVote.isPending ? "Удаление..." : "Да, удалить"}
                </button>
                <button
                  type="button"
                  disabled={deleteVote.isPending}
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer whitespace-nowrap"
                >
                  Отмена
                </button>
              </div>
            ) : (
              <>
                <Link
                  href={`/profile/votes/${vote.id}/edit`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-gray-200 transition whitespace-nowrap"
                >
                  <FiEdit2 className="w-3.5 h-3.5" />
                  <span>Редактировать</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-medium text-rose-300 transition cursor-pointer whitespace-nowrap"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                  <span>Удалить</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Main Vote Surface */}
      <article className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-8 space-y-6">
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400 flex-wrap tabular-nums">
            <span>{createdLabel}</span>
            <span aria-hidden="true">·</span>
            <span>обновлено {updatedLabel}</span>
            <span aria-hidden="true">·</span>
            <span className={statusMeta.textClass}>{statusMeta.label}</span>
            <span aria-hidden="true">·</span>
            <a
              href="#comments"
              className="hover:text-gray-200 transition-colors"
            >
              {commentsCount}{" "}
              {pluralizeRu(commentsCount, [
                "комментарий",
                "комментария",
                "комментариев",
              ])}
            </a>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance] break-words">
            {title}
          </h1>

          {/* Author & Vote Actions Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-white/[0.08]">
            {initiatorId ? (
              <Link
                href={`/profile/search/user/${initiatorId}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
                  {vote.initiator?.avatar ? (
                    <Image
                      src={vote.initiator.avatar}
                      alt={initiatorName}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  ) : (
                    <span className="text-sm font-semibold text-gray-300">
                      {(initiatorName[0] || "U").toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                    {initiatorName}
                  </p>
                  <p className="text-xs text-gray-400">{initiatorRoleLabel}</p>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
                  <span className="text-sm font-semibold text-gray-300">
                    {(initiatorName[0] || "U").toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {initiatorName}
                  </p>
                  <p className="text-xs text-gray-400">{initiatorRoleLabel}</p>
                </div>
              </div>
            )}

            <div className="shrink-0">
              <ActionButtons
                createProjectModal={() =>
                  openModal("createProjectOnVote", { votingProject: vote })
                }
                votingProject={vote}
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
          </div>
        </header>

        {/* Full Description */}
        <section aria-label="Описание проекта" className="space-y-2">
          <h2 className="text-xs font-medium text-gray-400">Описание</h2>
          <div className="text-[15px] sm:text-base text-gray-200 leading-relaxed whitespace-pre-line break-words">
            {vote.description}
          </div>
        </section>

        {/* Tech Stack */}
        <section aria-label="Стек технологий" className="space-y-2">
          <h2 className="text-xs font-medium text-gray-400">Стек технологий</h2>
          {vote.techStack.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {vote.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs bg-white/[0.04] border border-white/[0.08] text-gray-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">Стек не указан</p>
          )}
        </section>

        {/* Structured Project Parameters */}
        <section
          aria-label="Параметры заявки"
          className="pt-5 border-t border-white/[0.08] space-y-4"
        >
          <h2 className="text-sm font-semibold text-white">
            Информация о заявке
          </h2>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-sm">
            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Статус</dt>
              <dd className={statusMeta.textClass}>{statusMeta.label}</dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Участники</dt>
              <dd className="text-gray-200 tabular-nums">
                {votesCount}{" "}
                {pluralizeRu(votesCount, [
                  "человек",
                  "человека",
                  "человек",
                ])}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Комментарии</dt>
              <dd className="text-gray-200 tabular-nums">{commentsCount}</dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Инициатор</dt>
              <dd className="text-gray-200 truncate">
                {initiatorId ? (
                  <Link
                    href={`/profile/search/user/${initiatorId}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {initiatorName} · {initiatorRoleLabel}
                  </Link>
                ) : (
                  <span>
                    {initiatorName} · {initiatorRoleLabel}
                  </span>
                )}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Создана</dt>
              <dd className="text-gray-200 tabular-nums">{createdLabel}</dd>
            </div>

            <div className="space-y-1">
              <dt className="text-xs text-gray-400">Обновлена</dt>
              <dd className="text-gray-200 tabular-nums">{updatedLabel}</dd>
            </div>

            {vote.archivedAt && (
              <div className="space-y-1">
                <dt className="text-xs text-gray-400">Архивирована</dt>
                <dd className="text-gray-200 tabular-nums">
                  {formatDate(vote.archivedAt)}
                </dd>
              </div>
            )}

            <div className="space-y-1 min-w-0">
              <dt className="text-xs text-gray-400">Идентификатор</dt>
              <dd
                className="font-mono text-xs text-gray-400 truncate tabular-nums"
                title={vote.id}
              >
                {vote.id}
              </dd>
            </div>
          </dl>
        </section>

        {/* Full Participants List */}
        <section
          aria-label="Участники голосования"
          className="pt-5 border-t border-white/[0.08] space-y-4"
        >
          <div className="flex items-center gap-2">
            <FiUsers className="w-4 h-4 text-blue-400" />
            <h2 className="text-sm font-semibold text-white">
              Проголосовавшие участники
            </h2>
            <span className="text-xs text-gray-400 tabular-nums">
              · {participants.length}
            </span>
          </div>

          {participants.length === 0 ? (
            <p className="text-xs text-gray-500">
              Пока никто не проголосовал за участие.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {participants.map((participant) => {
                const name = participant.user?.name || "Участник";
                const roleLabel = getRoleText(participant.user?.role);

                return (
                  <Link
                    key={participant.userId}
                    href={`/profile/search/user/${participant.userId}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.06] transition min-w-0 group"
                  >
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
                      {participant.user?.avatar ? (
                        <Image
                          src={participant.user.avatar}
                          alt={name}
                          width={36}
                          height={36}
                          className="w-full h-full object-cover"
                          unoptimized
                        />
                      ) : (
                        <span className="text-xs font-semibold text-gray-300">
                          {(name[0] || "U").toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                        {name}
                      </p>
                      <p className="text-xs text-gray-400 truncate tabular-nums">
                        {roleLabel}
                        {participant.createdAt &&
                          ` · ${formatDate(participant.createdAt)}`}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Comments Section (always expanded on detail page) */}
        <div id="comments" className="scroll-mt-6">
          <VoteComments
            voteId={vote.id}
            commentsCount={commentsCount}
            defaultOpen={true}
            collapsible={false}
          />
        </div>
      </article>
    </div>
  );
};
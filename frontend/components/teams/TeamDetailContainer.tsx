"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiEdit2,
  FiFolder,
  FiLogOut,
  FiMessageSquare,
  FiRefreshCw,
  FiTrash2,
  FiTrendingUp,
  FiUserMinus,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { isApiError } from "@/api/base_api/base_api";

import { ProfileEntityCard } from "@/components/accounts/shared/layout/ProfileEntityCard";
import { getRoleLabel } from "@/components/dashboards/admin/constants";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { LeaveTeamModal } from "@/components/teams/LeaveTeamModal";
import { RemoveTeamMemberModal } from "@/components/teams/RemoveTeamMemberModal";
import { TeamInviteUserPanel } from "@/components/teams/TeamInviteUserPanel";
import { BackButton } from "@/components/ui/BackButton";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate } from "@/helpers/helpers";
import { TeamMemberDto, TeamMemberRole, TeamProjectSummaryDto } from "@/api/team/types";
import { useDeleteTeam, useLeaveTeam, useRemoveTeamMember, useTeamDetail, useUpdateTeam } from "@/api/team/team.hooks";

interface TeamDetailContainerProps {
  teamId: string;
}

type ProjectFilter = "all" | "active" | "completed";

const getTeamRoleLabel = (role: TeamMemberRole) => {
  switch (role) {
    case "OWNER":
      return "Владелец";
    case "ADMIN":
      return "Администратор";
    default:
      return "Участник";
  }
};

const getProjectStatusText = (status: TeamProjectSummaryDto["status"]) => {
  switch (status) {
    case "ACTIVE":
      return { label: "В работе", className: "text-blue-400 font-medium" };
    case "COMPLETED":
      return { label: "Завершён", className: "text-emerald-400 font-medium" };
    case "PAUSED":
      return { label: "На паузе", className: "text-amber-400 font-medium" };
    default:
      return { label: "Архив", className: "text-gray-400 font-medium" };
  }
};

export const TeamDetailContainer = ({ teamId }: TeamDetailContainerProps) => {
  const router = useRouter();
  const { user } = useAppUserData();

  const {
    data: team,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useTeamDetail(teamId);

  const updateTeam = useUpdateTeam(teamId);
  const deleteTeam = useDeleteTeam();
  const leaveTeam = useLeaveTeam();
  const removeMember = useRemoveTeamMember(teamId);

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editNameError, setEditNameError] = useState<string | undefined>();

  const [confirmDeleteTeam, setConfirmDeleteTeam] = useState(false);
  const [memberToRemove, setMemberToRemove] = useState<TeamMemberDto | null>(
    null,
  );
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("all");

  const projects = useMemo(() => team?.projects ?? [], [team?.projects]);

  const activeProjectsCount = useMemo(
    () =>
      projects.filter((p) => p.status === "ACTIVE" || p.status === "PAUSED")
        .length,
    [projects],
  );
  const completedProjectsCount = useMemo(
    () =>
      projects.filter((p) => p.status === "COMPLETED" || p.status === "ARCHIVED")
        .length,
    [projects],
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (projectFilter === "active") {
        return p.status === "ACTIVE" || p.status === "PAUSED";
      }
      if (projectFilter === "completed") {
        return p.status === "COMPLETED" || p.status === "ARCHIVED";
      }
      return true;
    });
  }, [projects, projectFilter]);

  if (isLoading) {
    return <SkeletonFactory type="teams.detail" />;
  }

  if (isError || !team) {
    const status = isApiError(error) ? error.status : undefined;
    const isAccessOrMissing = status === 403 || status === 404;

    return (
      <div className="space-y-4 pb-8">
        <BackButton fallbackUrl="/profile/teams" label="Команды" />
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-8 text-center space-y-3">
          <div className="w-11 h-11 mx-auto rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-gray-400">
            <FiUsers className="w-5 h-5" />
          </div>
          <p className="text-base font-medium text-white">
            {status === 403
              ? "У вас нет доступа к этой команде"
              : status === 404
                ? "Команда не найдена"
                : "Не удалось загрузить данные команды"}
          </p>
          {!isAccessOrMissing && (
            <div className="flex justify-center pt-1">
              <PrimaryButton
                variant="gray_800"
                size="sm"
                loading={isFetching}
                onClick={() => refetch()}
              >
                <FiRefreshCw className="w-3.5 h-3.5" />
                <span>Повторить</span>
              </PrimaryButton>
            </div>
          )}
        </div>
      </div>
    );
  }

  const isOwner = team.ownerId === user?.id || team.myRole === "OWNER";
  const isManager = isOwner || team.myRole === "ADMIN";
  const canLeaveTeam = !isOwner && user?.role !== "TEAMLEAD";

  const startEditing = () => {
    setEditName(team.name);
    setEditDescription(team.description ?? "");
    setEditNameError(undefined);
    setIsEditing(true);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = editName.trim();
    if (trimmed.length < 2) {
      setEditNameError("Минимум 2 символа");
      return;
    }
    setEditNameError(undefined);

    await updateTeam.mutateAsync({
      name: trimmed,
      description: editDescription.trim(),
    });
    setIsEditing(false);
  };

  const handleDeleteTeam = async () => {
    await deleteTeam.mutateAsync(team.id);
    router.push("/profile/teams");
  };

  const handleLeaveTeamConfirm = async (reason: string) => {
    await leaveTeam.mutateAsync({ teamId: team.id, reason });
    setIsLeaveModalOpen(false);
    router.push("/profile/teams");
  };

  const handleRemoveMemberConfirm = async (reason: string) => {
    if (!memberToRemove) return;
    await removeMember.mutateAsync({
      memberUserId: memberToRemove.userId,
      reason,
    });
    setMemberToRemove(null);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Шапка команды и управление */}
      <header className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <BackButton fallbackUrl="/profile/teams" label="К командам" />

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/profile/chat?mode=teams&teamId=${team.id}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-200 transition whitespace-nowrap"
            >
              <FiMessageSquare className="w-3.5 h-3.5" />
              <span>Открыть чат команды</span>
            </Link>

            {isManager && !isEditing && (
              <PrimaryButton
                size="sm"
                variant="gray_800"
                onClick={startEditing}
              >
                <FiEdit2 className="w-3.5 h-3.5" />
                <span>Редактировать</span>
              </PrimaryButton>
            )}

            {isOwner ? (
              confirmDeleteTeam ? (
                <div className="flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-2.5 py-1">
                  <span className="text-xs text-red-200 mr-1">
                    Удалить команду?
                  </span>
                  <PrimaryButton
                    size="sm"
                    variant="danger"
                    loading={deleteTeam.isPending}
                    onClick={handleDeleteTeam}
                  >
                    Да
                  </PrimaryButton>
                  <PrimaryButton
                    size="sm"
                    variant="gray_800"
                    disabled={deleteTeam.isPending}
                    onClick={() => setConfirmDeleteTeam(false)}
                  >
                    Отмена
                  </PrimaryButton>
                </div>
              ) : (
                <PrimaryButton
                  size="sm"
                  variant="gray_800"
                  onClick={() => setConfirmDeleteTeam(true)}
                  className="text-red-300 hover:text-red-200"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                  <span>Удалить</span>
                </PrimaryButton>
              )
            ) : canLeaveTeam ? (
              <PrimaryButton
                size="sm"
                variant="gray_800"
                onClick={() => setIsLeaveModalOpen(true)}
                className="text-amber-300 hover:text-amber-200"
              >
                <FiLogOut className="w-3.5 h-3.5" />
                <span>Покинуть команду</span>
              </PrimaryButton>
            ) : null}
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSaveEdit} className="space-y-3 pt-1">
            <PrimaryInput
              label="Название команды *"
              value={editName}
              onChange={(e) => {
                setEditName(e.target.value);
                if (editNameError) setEditNameError(undefined);
              }}
              error={editNameError}
              maxLength={80}
              fullWidth
              disabled={updateTeam.isPending}
              className="w-full px-3.5"
            />
            <PrimaryTextarea
              label="Описание команды"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              rows={3}
              maxLength={500}
              showCharCount
              disabled={updateTeam.isPending}
            />
            <div className="flex items-center gap-2">
              <PrimaryButton
                type="submit"
                size="sm"
                variant="primary"
                loading={updateTeam.isPending}
              >
                <FiCheck className="w-3.5 h-3.5" />
                <span>Сохранить</span>
              </PrimaryButton>
              <PrimaryButton
                type="button"
                size="sm"
                variant="gray_800"
                disabled={updateTeam.isPending}
                onClick={() => setIsEditing(false)}
              >
                <FiX className="w-3.5 h-3.5" />
                <span>Отмена</span>
              </PrimaryButton>
            </div>
          </form>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {team.name}
              </h1>
              <span className="text-xs font-medium text-blue-300">
                {getTeamRoleLabel(team.myRole)}
              </span>
            </div>

            {team.description && (
              <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
                {team.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400 tabular-nums pt-0.5">
              <span>Участников: {team.membersCount}</span>
              <span aria-hidden="true">·</span>
              <span>Проектов: {projects.length}</span>
              {isManager && team.pendingInvitationsCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Ожидает приглашений: {team.pendingInvitationsCount}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>Создана {formatDate(team.createdAt)}</span>
            </div>
          </div>
        )}
      </header>

      {/* Участники команды и управление приглашениями */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-7 rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-white">
              Участники команды
            </h2>
            <span className="text-xs text-gray-400 tabular-nums">
              {team.members.length}
            </span>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {team.members.map((member) => {
              const isSelf = member.userId === user?.id;
              const isTeamOwner =
                member.role === "OWNER" || member.userId === team.ownerId;
              const canRemove = isManager && !isTeamOwner && !isSelf;

              return (
                <div
                  key={member.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <Link
                    href={`/profile/search/user/${member.user.id}`}
                    className="flex items-center gap-3 min-w-0 flex-1 group"
                    title={`Перейти в аккаунт: ${member.user.name}`}
                  >
                    <UserAvatar
                      src={member.user.avatar}
                      name={member.user.name}
                      size={40}
                      className="w-10 h-10 border border-white/10"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors truncate">
                          {member.user.name}
                        </span>
                        {isSelf && (
                          <span className="text-[11px] text-gray-500 shrink-0">
                            (вы)
                          </span>
                        )}
                        <FiArrowUpRight className="w-3.5 h-3.5 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </div>
                      <p className="text-xs text-gray-400 truncate">
                        <span
                          className={
                            isTeamOwner ? "text-blue-300 font-medium" : ""
                          }
                        >
                          {getTeamRoleLabel(member.role)}
                        </span>
                        {" · "}
                        {getRoleLabel(member.user.role)}
                        {member.user.specialization
                          ? ` · ${member.user.specialization}`
                          : ""}
                      </p>
                    </div>
                  </Link>

                  {canRemove && (
                    <button
                      type="button"
                      disabled={removeMember.isPending}
                      onClick={() => setMemberToRemove(member)}
                      title={`Удалить ${member.user.name} из команды`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer disabled:opacity-50 shrink-0"
                    >
                      <FiUserMinus className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Удалить</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <aside className="lg:col-span-5">
          {isManager ? (
            <TeamInviteUserPanel
              teamId={team.id}
              pendingInvitations={team.pendingInvitations ?? []}
            />
          ) : (
            <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 sm:p-5 text-xs text-gray-400 leading-relaxed">
              Приглашать и удалять участников команды могут её владелец и
              администраторы. Общение команды доступно во вкладке «Команды»
              проектного чата.
            </div>
          )}
        </aside>
      </div>

      {/* Проекты, над которыми работает или работала команда */}
      <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <h2 className="text-base sm:text-lg font-semibold text-white">
              Проекты команды
            </h2>
            <span className="text-xs text-gray-400 tabular-nums">
              · {projects.length}
            </span>
          </div>

          {projects.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {(
                [
                  { id: "all", label: "Все", count: projects.length },
                  {
                    id: "active",
                    label: "В работе",
                    count: activeProjectsCount,
                  },
                  {
                    id: "completed",
                    label: "Завершённые",
                    count: completedProjectsCount,
                  },
                ] as const
              ).map((tab) => {
                const active = projectFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setProjectFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                      active
                        ? "bg-blue-600/20 text-blue-300 border border-blue-500/40"
                        : "bg-gray-900/50 text-gray-400 hover:text-white border border-white/[0.06]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="tabular-nums opacity-80">{tab.count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="py-8 text-center space-y-2 border border-dashed border-white/[0.08] rounded-xl">
            <div className="w-10 h-10 mx-auto rounded-xl bg-white/[0.04] flex items-center justify-center text-gray-500">
              <FiFolder className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-gray-300">
              У команды пока нет связанных проектов
            </p>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Здесь отображаются текущие и завершённые проекты, которыми
              руководит владелец команды или над которыми работают её
              участники.
            </p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-6 text-center text-xs text-gray-400">
            Нет проектов в выбранной категории
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredProjects.map((project) => {
              const statusMeta = getProjectStatusText(project.status);
              const dateLabel = project.completedAt
                ? formatDate(project.completedAt)
                : formatDate(project.startedAt || project.createdAt);

              return (
                <ProfileEntityCard
                  key={project.id}
                  href={`/profile/search/project/${project.id}`}
                  metaItems={[
                    <span key="status" className={statusMeta.className}>
                      {statusMeta.label}
                    </span>,
                    project.area || null,
                    <span key="date">{dateLabel}</span>,
                  ]}
                  title={project.name}
                  middleSlot={
                    project.techStack.length > 0 ? (
                      <CardTechStackList
                        techStack={project.techStack}
                        maxVisible={5}
                        size={18}
                        emptyText={null}
                      />
                    ) : undefined
                  }
                  footerFields={[
                    {
                      id: "tasks",
                      icon: <FiCheckCircle className="w-3.5 h-3.5" />,
                      value: `${project.tasksCompleted}/${project.tasksTotal}`,
                      title: "Выполнено задач",
                    },
                    {
                      id: "progress",
                      icon: <FiTrendingUp className="w-3.5 h-3.5" />,
                      value: `${Math.round(project.progress)}%`,
                      title: "Прогресс проекта",
                    },
                    {
                      id: "team-size",
                      icon: <FiUsers className="w-3.5 h-3.5" />,
                      value: project.currentTeamCount,
                      title: "Участников в проекте",
                    },
                  ]}
                />
              );
            })}
          </div>
        )}
      </section>

      {memberToRemove && (
        <RemoveTeamMemberModal
          teamName={team.name}
          memberName={memberToRemove.user.name}
          isSubmitting={removeMember.isPending}
          onClose={() => setMemberToRemove(null)}
          onConfirm={handleRemoveMemberConfirm}
        />
      )}

      {isLeaveModalOpen && (
        <LeaveTeamModal
          teamName={team.name}
          isSubmitting={leaveTeam.isPending}
          onClose={() => setIsLeaveModalOpen(false)}
          onConfirm={handleLeaveTeamConfirm}
        />
      )}
    </div>
  );
};
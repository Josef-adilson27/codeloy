"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  FiCheck,
  FiMail,
  FiPlus,
  FiRefreshCw,
  FiSearch,
  FiUsers,
  FiX,
} from "react-icons/fi";

import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { CreateTeamModal } from "@/components/teams/CreateTeamModal";
import { TeamCard } from "@/components/teams/TeamCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { formatDate } from "@/helpers/helpers";
import { useAcceptTeamInvite, useMyTeams, useRejectTeamInvite, useTeamInvitations } from "@/api/team/team.hooks";

type TeamFilter = "all" | "owned" | "joined";

export const TeamsPageContainer = () => {
  const { user } = useAppUserData();
  const isTeamlead = user?.role === "TEAMLEAD";

  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<TeamFilter>("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const {
    data: teams = [],
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useMyTeams();

  const { data: invitations = [] } = useTeamInvitations();
  const acceptInvite = useAcceptTeamInvite();
  const rejectInvite = useRejectTeamInvite();

  const [respondingInviteId, setRespondingInviteId] = useState<string | null>(
    null,
  );

  const ownedCount = useMemo(
    () => teams.filter((t) => t.myRole === "OWNER").length,
    [teams],
  );
  const joinedCount = useMemo(
    () => teams.filter((t) => t.myRole !== "OWNER").length,
    [teams],
  );

  const filteredTeams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return teams.filter((team) => {
      if (filter === "owned" && team.myRole !== "OWNER") return false;
      if (filter === "joined" && team.myRole === "OWNER") return false;
      if (!q) return true;

      const matchName = team.name.toLowerCase().includes(q);
      const matchDesc = team.description?.toLowerCase().includes(q) ?? false;
      const matchMember = team.members.some((m) =>
        m.user.name.toLowerCase().includes(q),
      );
      return matchName || matchDesc || matchMember;
    });
  }, [teams, filter, searchQuery]);

  const handleAccept = async (invitationId: string) => {
    setRespondingInviteId(invitationId);
    try {
      await acceptInvite.mutateAsync(invitationId);
    } finally {
      setRespondingInviteId(null);
    }
  };

  const handleReject = async (invitationId: string) => {
    setRespondingInviteId(invitationId);
    try {
      await rejectInvite.mutateAsync(invitationId);
    } finally {
      setRespondingInviteId(null);
    }
  };

  if (isLoading) {
    return <SkeletonFactory type="teams.list" />;
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Заголовок страницы */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Команды
            </h1>
            <span className="text-sm text-gray-400 tabular-nums">
              · {teams.length}
            </span>
          </div>
          <p className="text-sm text-gray-400 mt-1">
            {isTeamlead
              ? "Собирайте команды, приглашайте участников и общайтесь во вкладке «Команды» проектного чата"
              : "Список ваших команд и входящих приглашений. Создавать команды может только тимлид"}
          </p>
        </div>

        {isTeamlead && (
          <PrimaryButton
            variant="primary"
            size="md"
            onClick={() => setIsCreateOpen(true)}
          >
            <FiPlus className="w-4 h-4" />
            <span>Создать команду</span>
          </PrimaryButton>
        )}
      </header>

      {/* Входящие приглашения в команды */}
      {invitations.length > 0 && (
        <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <FiMail className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Приглашения в команды</span>
            </div>
            <span className="text-xs text-blue-300 font-medium tabular-nums">
              {invitations.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {invitations.map((inv) => {
              const isBusy =
                respondingInviteId === inv.id &&
                (acceptInvite.isPending || rejectInvite.isPending);

              return (
                <div
                  key={inv.id}
                  className="rounded-xl border border-white/[0.08] bg-gray-950/35 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-sm font-semibold text-white">
                        {inv.team.name}
                      </span>
                      <span className="text-xs text-gray-500 tabular-nums">
                        · Участников: {inv.team.membersCount}
                      </span>
                      <span className="text-xs text-gray-500 tabular-nums">
                        · {formatDate(inv.createdAt)}
                      </span>
                    </div>

                    {inv.message && (
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {inv.message}
                      </p>
                    )}

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span>Отправил(а):</span>
                      <Link
                        href={`/profile/search/user/${inv.inviter.id}`}
                        className="inline-flex items-center gap-1.5 text-gray-200 hover:text-blue-400 transition-colors"
                      >
                        <UserAvatar
                          src={inv.inviter.avatar}
                          name={inv.inviter.name}
                          size={20}
                          className="w-5 h-5"
                        />
                        <span className="font-medium">{inv.inviter.name}</span>
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <PrimaryButton
                      size="sm"
                      variant="gray_800"
                      disabled={isBusy}
                      onClick={() => handleReject(inv.id)}
                    >
                      <FiX className="w-3.5 h-3.5" />
                      <span>Отклонить</span>
                    </PrimaryButton>
                    <PrimaryButton
                      size="sm"
                      variant="success"
                      loading={isBusy && acceptInvite.isPending}
                      disabled={isBusy}
                      onClick={() => handleAccept(inv.id)}
                    >
                      <FiCheck className="w-3.5 h-3.5" />
                      <span>Принять</span>
                    </PrimaryButton>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Фильтр и поиск */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(
            [
              { id: "all", label: "Все", count: teams.length },
              ...(isTeamlead
                ? [{ id: "owned" as const, label: "Мои", count: ownedCount }]
                : []),
              { id: "joined", label: "Участвую", count: joinedCount },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? "bg-blue-600/20 text-blue-300 border border-blue-500/40"
                    : "bg-[var(--card-primary)] text-gray-400 hover:text-white border border-[var(--border-card)]"
                }`}
              >
                <span>{tab.label}</span>
                <span className="tabular-nums opacity-80">{tab.count}</span>
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-80">
          <PrimaryInput
            placeholder="Поиск по названию или участнику..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            startIcon={<FiSearch className="w-4 h-4" />}
            endIcon={searchQuery ? <FiX className="w-4 h-4" /> : undefined}
            onEndIconClick={() => setSearchQuery("")}
            fullWidth
            className="w-full pr-9"
          />
        </div>
      </div>

      {/* Ошибка загрузки */}
      {isError ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-8 text-center space-y-3">
          <p className="text-sm text-gray-300">
            Не удалось загрузить список команд
          </p>
          <div className="flex justify-center">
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
        </div>
      ) : filteredTeams.length === 0 ? (
        /* Пустое состояние */
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-3">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <FiUsers className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-base font-semibold text-white">
              {teams.length === 0
                ? "У вас пока нет команд"
                : "Команды не найдены"}
            </h2>
            <p className="text-sm text-gray-400">
              {teams.length === 0
                ? isTeamlead
                  ? "Создайте первую команду, пригласите участников и начните работу."
                  : "Создавать команды может только тимлид. Принять приглашение можно в списке выше."
                : "Попробуйте изменить поисковый запрос или переключить фильтр."}
            </p>
          </div>
          {teams.length === 0 && isTeamlead ? (
            <div className="flex justify-center pt-1">
              <PrimaryButton
                variant="primary"
                size="md"
                onClick={() => setIsCreateOpen(true)}
              >
                <FiPlus className="w-4 h-4" />
                <span>Создать команду</span>
              </PrimaryButton>
            </div>
          ) : teams.length > 0 ? (
            <div className="flex justify-center pt-1">
              <PrimaryButton
                variant="gray_800"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setFilter("all");
                }}
              >
                Сбросить фильтры
              </PrimaryButton>
            </div>
          ) : null}
        </div>
      ) : (
        /* Сетка карточек команд */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredTeams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      )}

      {isTeamlead && (
        <CreateTeamModal
          isOpen={isCreateOpen}
          onClose={() => setIsCreateOpen(false)}
        />
      )}
    </div>
  );
};

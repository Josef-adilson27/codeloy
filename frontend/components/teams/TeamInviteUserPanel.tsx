"use client";

import { useState } from "react";
import Link from "next/link";
import { FiCheck, FiClock, FiSearch, FiUserPlus, FiX } from "react-icons/fi";

import { getRoleLabel } from "@/components/dashboards/admin/constants";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { useDebounce } from "@/hooks/data/useDebounce";
import { TeamOutgoingInvitationDto } from "@/api/team/types";
import { useCancelTeamInvitation, useInviteTeamMembers, useSearchTeamUsers } from "@/api/team/team.hooks";

interface TeamInviteUserPanelProps {
  teamId: string;
  pendingInvitations?: TeamOutgoingInvitationDto[];
}

export const TeamInviteUserPanel = ({
  teamId,
  pendingInvitations = [],
}: TeamInviteUserPanelProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [inviteMessage, setInviteMessage] = useState("");
  const [invitingUserId, setInvitingUserId] = useState<string | null>(null);

  const debouncedQuery = useDebounce(searchQuery.trim(), 250);
  const { data: users = [], isLoading } = useSearchTeamUsers(
    debouncedQuery,
    teamId,
    true,
  );
  const inviteMembers = useInviteTeamMembers(teamId);
  const cancelInvitation = useCancelTeamInvitation(teamId);

  const handleInvite = async (userId: string) => {
    setInvitingUserId(userId);
    try {
      await inviteMembers.mutateAsync({
        userIds: [userId],
        message: inviteMessage.trim() || undefined,
      });
      setInviteMessage("");
    } finally {
      setInvitingUserId(null);
    }
  };

  return (
    <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 sm:p-5 space-y-4">
      <div>
        <h2 className="text-base font-semibold text-white">
          Найти и пригласить участника
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">
          Найдите пользователя по имени или специализации и отправьте приглашение
        </p>
      </div>

      <div className="space-y-2.5">
        <PrimaryInput
          placeholder="Имя или специализация..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          startIcon={<FiSearch className="w-4 h-4" />}
          endIcon={searchQuery ? <FiX className="w-4 h-4" /> : undefined}
          onEndIconClick={() => setSearchQuery("")}
          fullWidth
          className="w-full pr-9"
        />

        <PrimaryInput
          placeholder="Комментарий к приглашению (необязательно)"
          value={inviteMessage}
          onChange={(e) => setInviteMessage(e.target.value)}
          maxLength={300}
          fullWidth
          className="w-full px-3.5"
        />
      </div>

      <div className="max-h-72 overflow-y-auto custom-scroll divide-y divide-white/[0.06] rounded-xl border border-white/[0.07] bg-gray-950/35">
        {isLoading ? (
          <div className="p-3.5 text-xs text-gray-400">
            Поиск пользователей...
          </div>
        ) : users.length === 0 ? (
          <div className="p-3.5 text-xs text-gray-500">
            Подходящие пользователи не найдены
          </div>
        ) : (
          users.map((candidate) => {
            const roleLabel = getRoleLabel(candidate.role);
            const isMember = candidate.memberStatus === "MEMBER";
            const isPending = candidate.memberStatus === "PENDING";
            const isSendingThis =
              inviteMembers.isPending && invitingUserId === candidate.id;

            return (
              <div
                key={candidate.id}
                className="flex items-center justify-between gap-2.5 px-3 py-2.5 hover:bg-white/[0.02] transition-colors"
              >
                <Link
                  href={`/profile/search/user/${candidate.id}`}
                  className="flex items-center gap-2.5 min-w-0 flex-1 group"
                >
                  <UserAvatar
                    src={candidate.avatar}
                    name={candidate.name}
                    size={36}
                    className="w-9 h-9 border border-white/10"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors truncate">
                      {candidate.name}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {roleLabel}
                      {candidate.specialization
                        ? ` · ${candidate.specialization}`
                        : ""}
                    </p>
                  </div>
                </Link>

                {isMember ? (
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-400 shrink-0 tabular-nums">
                    <FiCheck className="w-3.5 h-3.5" />
                    В команде
                  </span>
                ) : isPending ? (
                  <span className="inline-flex items-center gap-1 text-xs text-amber-300 shrink-0 tabular-nums">
                    <FiClock className="w-3.5 h-3.5" />
                    Приглашён
                  </span>
                ) : (
                  <PrimaryButton
                    size="sm"
                    variant="primary"
                    loading={isSendingThis}
                    disabled={inviteMembers.isPending}
                    onClick={() => handleInvite(candidate.id)}
                  >
                    <FiUserPlus className="w-3.5 h-3.5" />
                    <span>Пригласить</span>
                  </PrimaryButton>
                )}
              </div>
            );
          })
        )}
      </div>

      {pendingInvitations.length > 0 && (
        <div className="pt-2 border-t border-white/[0.08] space-y-2.5">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span className="font-medium text-gray-300">
              Отправленные приглашения
            </span>
            <span className="tabular-nums">{pendingInvitations.length}</span>
          </div>

          <div className="space-y-2">
            {pendingInvitations.map((inv) => (
              <div
                key={inv.id}
                className="flex items-center justify-between gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2"
              >
                <Link
                  href={`/profile/search/user/${inv.invitee.id}`}
                  className="flex items-center gap-2.5 min-w-0 flex-1 group"
                >
                  <UserAvatar
                    src={inv.invitee.avatar}
                    name={inv.invitee.name}
                    size={28}
                    className="w-7 h-7"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-white group-hover:text-blue-400 transition-colors truncate">
                      {inv.invitee.name}
                    </p>
                    <p className="text-[11px] text-gray-500 truncate">
                      Ожидает ответа
                    </p>
                  </div>
                </Link>

                <button
                  type="button"
                  disabled={cancelInvitation.isPending}
                  onClick={() => cancelInvitation.mutate(inv.id)}
                  className="text-xs text-gray-400 hover:text-rose-400 px-2 py-1 rounded-lg hover:bg-rose-500/10 transition cursor-pointer disabled:opacity-50 shrink-0"
                >
                  Отозвать
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

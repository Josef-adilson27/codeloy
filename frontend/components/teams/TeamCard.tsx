"use client";

import Link from "next/link";
import { FiMail, FiMessageSquare, FiUsers } from "react-icons/fi";

import { ProfileEntityCard } from "@/components/accounts/shared/layout/ProfileEntityCard";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { formatDate } from "@/helpers/helpers";
import { TeamDto } from "@/api/team/types";

interface TeamCardProps {
  team: TeamDto;
}

const getTeamRoleText = (role: TeamDto["myRole"]) => {
  switch (role) {
    case "OWNER":
      return "Владелец";
    case "ADMIN":
      return "Администратор";
    default:
      return "Участник";
  }
};

export const TeamCard = ({ team }: TeamCardProps) => {
  const visibleMembers = team.members.slice(0, 4);
  const extraMembersCount = Math.max(0, team.membersCount - visibleMembers.length);

  return (
    <ProfileEntityCard
      href={`/profile/teams/${team.id}`}
      metaItems={[
        <span key="role" className="text-blue-300 font-medium">
          {getTeamRoleText(team.myRole)}
        </span>,
        <span key="activity">
          {formatDate(team.chat.lastMessageTime || team.updatedAt)}
        </span>,
      ]}
      title={team.name}
      subtitle={team.description || undefined}
      middleSlot={
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center -space-x-2 shrink-0">
              {visibleMembers.map((member) => (
                <UserAvatar
                  key={member.id}
                  src={member.user.avatar}
                  name={member.user.name}
                  size={28}
                  className="w-7 h-7 ring-2 ring-[var(--card-primary)]"
                />
              ))}
            </div>
            <span className="text-xs text-gray-400 truncate">
              {extraMembersCount > 0
                ? `и ещё ${extraMembersCount}`
                : visibleMembers.map((m) => m.user.name).join(", ")}
            </span>
          </div>

          <p className="text-xs text-gray-400 truncate">
            {team.chat.lastMessage
              ? team.chat.lastMessage
              : "Общий чат готов к первому сообщению"}
          </p>
        </div>
      }
      footerStart={
        <Link
          href={`/profile/search/user/${team.owner.id}`}
          className="group/owner inline-flex items-center gap-2 min-w-0"
          title={`Открыть профиль: ${team.owner.name}`}
        >
          <UserAvatar
            src={team.owner.avatar}
            name={team.owner.name}
            size={28}
            className="w-7 h-7 border border-white/10"
          />
          <span className="text-xs text-gray-300 group-hover/owner:text-blue-400 transition-colors truncate max-w-[140px]">
            {team.owner.name}
          </span>
        </Link>
      }
      footerFields={[
        {
          id: "members",
          icon: <FiUsers className="w-3.5 h-3.5" />,
          value: team.membersCount,
          title: "Участников в команде",
        },
        {
          id: "messages",
          icon: <FiMessageSquare className="w-3.5 h-3.5" />,
          value: team.messagesCount,
          title: "Сообщений в чате",
        },
        ...(team.pendingInvitationsCount > 0
          ? [
              {
                id: "pending",
                icon: <FiMail className="w-3.5 h-3.5" />,
                value: team.pendingInvitationsCount,
                title: "Ожидающих приглашений",
              },
            ]
          : []),
      ]}
    />
  );
};

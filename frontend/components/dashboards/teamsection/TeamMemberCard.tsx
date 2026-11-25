"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowUpRight,
  FiClock,
  FiMessageCircle,
  FiStar,
  FiXCircle,
} from "react-icons/fi";
import { LuCrown } from "react-icons/lu";
import { ProjectParticipant } from "@/api/project/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";

interface TeamMemberCardProps {
  member: ProjectParticipant;
  canMessage?: boolean;
}

const ROLE_STYLES = {
  TEAMLEAD: {
    label: "Тимлид",
    cardClass:
      "border-blue-500/25 bg-gradient-to-r from-blue-950/35 via-gray-800/40 to-gray-900/40 hover:border-blue-500/45 hover:from-blue-950/45",
    avatarRing: "ring-2 ring-blue-500/40",
    badgeClass: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  },
  MENTOR: {
    label: "Ментор",
    cardClass:
      "border-emerald-500/20 bg-gradient-to-r from-emerald-950/25 via-gray-800/40 to-gray-900/40 hover:border-emerald-500/40 hover:from-emerald-950/35",
    avatarRing: "ring-2 ring-emerald-500/30",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  DEVELOPER: {
    label: "Разработчик",
    cardClass:
      "border-gray-700/50 bg-gray-800/35 hover:bg-gray-800/55 hover:border-blue-500/30",
    avatarRing: "ring-1 ring-gray-700/80",
    badgeClass: "bg-slate-700/40 text-gray-300 border-gray-600/40",
  },
} as const;

export default function TeamMemberCard({
  member,
  canMessage,
}: TeamMemberCardProps) {
  const router = useRouter();
  const { user, activeProject } = useAppUserData();
  const { openModal } = useModal();

  const isLeft = member.status === "LEFT";
  const isKicked = member.status === "KICKEDOUT";
  const isInactive = isLeft || isKicked;

  const isTeamlead = member.role === "TEAMLEAD";
  const isMentor = member.role === "MENTOR";

  const roleStyle =
    ROLE_STYLES[member.role as keyof typeof ROLE_STYLES] ??
    ROLE_STYLES.DEVELOPER;

  const isCurrentUserParticipant =
    !!user?.id &&
    !!activeProject &&
    (activeProject.teamleadCreatorId === user.id ||
      activeProject.participants?.some(
        (p) =>
          p.userId === user.id &&
          p.status !== "LEFT" &&
          p.status !== "KICKEDOUT",
      ));

  const allowDirectMessage =
    (canMessage ?? isCurrentUserParticipant) &&
    !isInactive &&
    !!user?.id &&
    member.userId !== user.id;

  const canKick =
    user?.role === "TEAMLEAD" &&
    !isInactive &&
    !isTeamlead &&
    member.userId !== user.id;

  const handleOpenKickModal = () => {
    openModal("kickOut", { memberId: member.userId });
  };

  const handleDirectMessage = () => {
    router.push(`/profile/chat?dm=${encodeURIComponent(member.userId)}`);
  };

  return (
    <div
      className={`
        group relative rounded-xl border p-3.5
        flex flex-col sm:flex-row sm:items-center justify-between gap-3
        transition-all duration-200
        ${
          isInactive
            ? "border-gray-700/40 bg-gray-900/40 opacity-75 hover:opacity-95"
            : roleStyle.cardClass
        }
        ${isKicked ? "border-red-500/25" : ""}
        ${isLeft ? "border-yellow-500/25" : ""}
      `}
    >
      <div className="flex items-center gap-3 min-w-0">
        {/* Аватар */}
        <div className="relative shrink-0">
          <div
            className={`
              w-11 h-11 rounded-full overflow-hidden flex items-center justify-center bg-gray-800
              ${isInactive ? "opacity-60 grayscale" : roleStyle.avatarRing}
            `}
          >
            <Image
              className="w-full h-full object-cover"
              alt={member.user.name}
              width={44}
              height={44}
              src={member.user.avatar || "/default-avatar.png"}
              unoptimized
            />
          </div>

          {isInactive ? (
            <div className="absolute inset-0 bg-black/45 rounded-full flex items-center justify-center">
              {isKicked ? (
                <FiXCircle className="w-5 h-5 text-red-400" />
              ) : (
                <FiClock className="w-5 h-5 text-yellow-400" />
              )}
            </div>
          ) : (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-gray-900" />
          )}
        </div>

        {/* Информация об участнике */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <p
              className={`text-sm font-semibold truncate ${
                isInactive ? "text-gray-400" : "text-white"
              }`}
            >
              {member.user.name}
            </p>

            {/* Единый бейдж роли */}
            <span
              className={`
                inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5
                rounded-md border whitespace-nowrap ${roleStyle.badgeClass}
              `}
            >
              {isTeamlead && <LuCrown className="w-3 h-3 text-amber-400" />}
              {roleStyle.label}
            </span>

            {/* Статус выхода / исключения */}
            {isInactive && (
              <span
                className={`
                  inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md border whitespace-nowrap
                  ${
                    isKicked
                      ? "text-red-400 border-red-500/30 bg-red-500/10"
                      : "text-yellow-400 border-yellow-500/30 bg-yellow-500/10"
                  }
                `}
              >
                {isKicked ? (
                  <FiXCircle className="w-2.5 h-2.5" />
                ) : (
                  <FiClock className="w-2.5 h-2.5" />
                )}
                {isKicked ? "Исключен" : "Покинул проект"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1 text-xs">
            <span className="inline-flex items-center gap-1">
              <FiStar
                className={`w-3 h-3 ${
                  isInactive
                    ? "text-gray-500"
                    : "text-yellow-500 fill-yellow-500"
                }`}
              />
              <span className={isInactive ? "text-gray-500" : "text-gray-300"}>
                {member.user.rating ?? 0}
              </span>
            </span>

            {member.joinedAt && (
              <span className="text-gray-500">
                • {new Date(member.joinedAt).toLocaleDateString("ru-RU")}
              </span>
            )}

            {isMentor && !isInactive && (
              <span className="hidden md:inline text-[11px] text-emerald-400/80">
                • Наставничество
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Действия */}
      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        {allowDirectMessage && (
          <button
            type="button"
            onClick={handleDirectMessage}
            title="Написать личное сообщение"
            aria-label={`Написать личное сообщение ${member.user.name}`}
            className="
              inline-flex items-center justify-center p-2 rounded-lg
              bg-blue-600/15 border border-blue-500/30
              text-blue-400 hover:bg-blue-600/25 hover:text-blue-200 hover:border-blue-400/50
              transition cursor-pointer
            "
          >
            <FiMessageCircle className="w-4 h-4" />
          </button>
        )}

        <Link
          href={`/profile/search/user/${member.userId}`}
          className="
            inline-flex items-center gap-1 bg-gray-700/40 hover:bg-gray-600/50
            border border-gray-600/30 text-gray-200 py-1.5 px-3 rounded-lg
            transition text-xs font-medium
          "
        >
          Профиль
          <FiArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
        </Link>

        {canKick && (
          <button
            type="button"
            onClick={handleOpenKickModal}
            className="
              inline-flex items-center gap-1 bg-red-500/10 hover:bg-red-500/20
              border border-red-500/25 text-red-400 py-1.5 px-3 rounded-lg
              transition text-xs font-medium cursor-pointer
            "
          >
            <FiXCircle className="w-3.5 h-3.5" />
            Исключить
          </button>
        )}
      </div>
    </div>
  );
}
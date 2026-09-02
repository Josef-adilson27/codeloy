// components/project/DeveloperCard.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { FiStar, FiClock, FiXCircle } from "react-icons/fi";

import { useModal } from "@/contexts/ModalContext";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { ProjectParticipant } from "@/api/project/types";

interface DeveloperCardProps {
  member: ProjectParticipant;
}

export default function DeveloperCard({ member }: DeveloperCardProps) {

  const { user } = useCurrentProfileUser();
  const { openModal } = useModal();

  const handleOpen = (data: { memberId: string }) => {
    openModal("kickOut", data);
  };
  const isLeft = member.status === "LEFT";
  const isKicked = member.status === "KICKEDOUT";
  const isInactive = isLeft || isKicked;

  const getStatusConfig = () => {
    if (isLeft) {
      return {
        label: "Покинул проект",
        icon: FiClock,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        textColor: "text-yellow-400",
      };
    }
    if (isKicked) {
      return {
        label: "Исключен",
        icon: FiXCircle,
        color: "text-red-400",
        bg: "bg-red-500/10",
        border: "border-red-500/30",
        textColor: "text-red-400",
      };
    }
    return {
      label: "Активен",
      icon: null,
      color: "text-green-400",
      bg: "bg-green-500/10",
      border: "border-green-500/30",
      textColor: "text-green-400",
    };
  };

  const statusConfig = getStatusConfig();

  return (
    <div
      className={`
        rounded-lg border p-3 flex items-center justify-between transition-all duration-200
        ${
          isInactive
            ? "border-gray-600/30 bg-gray-800/20 opacity-75 hover:opacity-90"
            : "border-gray-700/50 bg-gray-800/30 hover:bg-gray-700/30"
        }
        ${isKicked ? "border-red-500/20" : ""}
        ${isLeft ? "border-yellow-500/20" : ""}
      `}
    >
      <div className="flex items-center gap-3">
        {/* Аватар */}
        <div className="relative">
          <div
            className={`
            w-10 h-10 rounded-full flex items-center justify-center overflow-hidden
            ${isInactive ? "opacity-60 grayscale" : ""}
          `}
          >
            <Image
              className="w-full h-full object-cover"
              alt={member.user.name}
              width={40}
              height={40}
              src={member.user.avatar || "/default-avatar.png"}
              unoptimized
            />
          </div>
          {isInactive && (
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center">
              {isKicked ? (
                <FiXCircle className="w-5 h-5 text-red-400" />
              ) : (
                <FiClock className="w-5 h-5 text-yellow-400" />
              )}
            </div>
          )}
          {!isInactive && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900" />
          )}
        </div>

        {/* Информация */}
        <div>
          <div className="flex items-center gap-2">
            <p
              className={`text-sm font-medium ${isInactive ? "text-gray-400" : "text-white"}`}
            >
              {member.user.name}
            </p>
            {/* Бейдж статуса */}
            {isInactive && (
              <span
                className={`
                flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full border
                ${
                  isKicked
                    ? "text-red-400 border-red-500/30 bg-red-500/10"
                    : "text-yellow-400 border-yellow-500/30 bg-yellow-500/10"
                }
              `}
              >
                {statusConfig.icon && (
                  <statusConfig.icon className="w-2.5 h-2.5" />
                )}
                {statusConfig.label}
              </span>
            )}
          </div>
          <div className="flex items-center gap-0.5 mt-0.5">
            <FiStar
              className={`w-3 h-3 ${isInactive ? "text-gray-500" : "text-yellow-500 fill-yellow-500"}`}
            />
            <span
              className={`text-xs ${isInactive ? "text-gray-500" : "text-gray-400"}`}
            >
              {member.user.rating || 0}
            </span>
            {member.joinedAt && (
              <span className="text-xs text-gray-500 ml-2">
                • {new Date(member.joinedAt).toLocaleDateString("ru-RU")}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <Link href={`/profile/search/user/${member.userId}`}>
          <button className="flex items-center gap-1 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 py-1 px-3 rounded-lg transition text-sm">
            Перейти
          </button>
        </Link>
        {user?.role === "TEAMLEAD" && !isInactive && (
          <button
            onClick={() =>
              handleOpen({
                memberId: member.userId,
              })
            }
            className="flex items-center gap-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 py-1 px-3 rounded-lg transition text-sm"
          >
            <FiXCircle className="w-3.5 h-3.5" />
            Исключить
          </button>
        )}
        {isInactive && (
          <span className="flex items-center gap-1 text-xs text-gray-500 py-1 px-3 rounded-lg bg-gray-800/30">
            {isKicked ? "Исключен" : "Покинул"}
          </span>
        )}
      </div>
    </div>
  );
}

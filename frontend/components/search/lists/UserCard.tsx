"use client";
import { memo, useState } from "react";
import Image from "next/image";
import { FiChevronRight, FiStar } from "react-icons/fi";

import { User } from "@/api/auth/types";
import RoleBadge from "./RoleBadge";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";

interface UserCardProps {
  user: User;
  rank?: number;
  variant?: "default" | "compact" | "detailed";
  showStats?: boolean;
  className?: string;
}

const LEVEL_LABELS: Record<string, string> = {
  JUNIOR: "Junior",
  MIDDLE: "Middle",
  SENIOR: "Senior",
  LEAD: "Lead",
  ARCHTECT: "Architect",
};

const getUserInitials = (name?: string): string => {
  const trimmed = name?.trim();
  if (!trimmed) return "П";
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
};

const formatExperience = (years: number): string => {
  const mod10 = years % 10;
  const mod100 = years % 100;
  if (mod10 === 1 && mod100 !== 11) return `${years} год`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${years} года`;
  }
  return `${years} лет`;
};

const formatProjectsCount = (count: number): string => {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} проект`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} проекта`;
  }
  return `${count} проектов`;
};

const getRankTone = (rank: number): string => {
  if (rank === 1) return "text-yellow-300";
  if (rank === 2) return "text-slate-200";
  if (rank === 3) return "text-[#e59258]";
  return "text-gray-500";
};

export const UserCard = memo(
  ({ user, rank, showStats = true, className = "" }: UserCardProps) => {
    const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
    const avatarSrc = user.avatar?.trim() || "";
    const showAvatarImage = Boolean(avatarSrc) && failedAvatarUrl !== avatarSrc;

    const experienceYears = Number(user.experience ?? 0);
    const completedProjects = Number(user.completedProjectsCount ?? 0);
    const ratingValue = Number(user.rating ?? 0);
    const levelLabel = user.level ? LEVEL_LABELS[user.level] ?? user.level : null;
    const techList = Array.isArray(user.techStack) ? user.techStack : [];
    const specialization = user.specialization?.trim();

    return (
      <div
        className={`group h-[124px] flex items-center gap-3.5 sm:gap-4 px-4 py-3.5 rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] hover:border-blue-500/40 hover:bg-white/[0.03] transition-colors duration-200 cursor-pointer overflow-hidden ${className}`}
      >
        {typeof rank === "number" && (
          <div
            className={`w-8 sm:w-9 text-center font-semibold text-sm sm:text-base tabular-nums shrink-0 ${getRankTone(rank)}`}
            aria-label={`Место ${rank}`}
          >
            #{rank}
          </div>
        )}

        <div className="relative shrink-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/[0.06] overflow-hidden border border-white/[0.08]">
            {showAvatarImage ? (
              <Image
                width={56}
                height={56}
                src={avatarSrc}
                alt={user.name || "Пользователь"}
                className="w-full h-full object-cover"
                onError={() => setFailedAvatarUrl(avatarSrc)}
                unoptimized
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600/30 to-indigo-600/30 text-blue-200 font-semibold text-sm sm:text-base select-none"
                aria-hidden="true"
              >
                {getUserInitials(user.name)}
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
          <div className="flex items-center gap-1.5 min-w-0 h-5">
            <h3 className="text-white font-semibold truncate text-sm sm:text-base group-hover:text-blue-400 transition-colors">
              {user.name || "Пользователь"}
            </h3>
            <span className="text-gray-600 shrink-0" aria-hidden="true">
              ·
            </span>
            <span className="shrink-0">
              <RoleBadge role={user.role} />
            </span>
            {levelLabel && (
              <>
                <span className="text-gray-600 shrink-0" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
                  {levelLabel}
                </span>
              </>
            )}
          </div>

          <p
            className={`text-xs truncate h-4 leading-4 ${
              specialization ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {specialization || "Специализация не указана"}
          </p>

          {showStats && (
            <div className="flex items-center gap-x-2 text-xs text-gray-400 tabular-nums whitespace-nowrap overflow-hidden h-4 leading-4">
              <span className="inline-flex items-center gap-1 text-gray-200 font-medium shrink-0">
                <FiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                {ratingValue}
              </span>
              <span className="shrink-0" aria-hidden="true">
                ·
              </span>
              <span className="shrink-0">
                {formatProjectsCount(completedProjects)}
              </span>
              {experienceYears > 0 && (
                <>
                  <span className="shrink-0" aria-hidden="true">
                    ·
                  </span>
                  <span className="shrink-0">
                    Опыт {formatExperience(experienceYears)}
                  </span>
                </>
              )}
              {user.location && (
                <>
                  <span className="shrink-0" aria-hidden="true">
                    ·
                  </span>
                  <span className="truncate min-w-0">{user.location}</span>
                </>
              )}
            </div>
          )}

          <CardTechStackList techStack={techList} maxVisible={5} size={20} />
        </div>

        <div className="shrink-0 p-1.5 rounded-lg text-gray-500 group-hover:text-blue-400 transition-colors">
          <FiChevronRight className="w-4 h-4" />
        </div>
      </div>
    );
  },
);

UserCard.displayName = "UserCard";

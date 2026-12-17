"use client";

import { memo, useState } from "react";
import Image from "next/image";
import { FiAward, FiBriefcase, FiClock, FiStar } from "react-icons/fi";
import { User } from "@/api/auth/types";
import { UserSortBy } from "@/api/user/types";
import RoleBadge from "./RoleBadge";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";

interface RatingPodiumCardProps {
  user: User;
  rank: 1 | 2 | 3 | number;
  sortBy?: UserSortBy;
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
  if (mod10 === 1 && mod100 !== 11) return `${years} г.`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${years} г.`;
  }
  return `${years} л.`;
};

const getPodiumStyles = (rank: number) => {
  if (rank === 1) {
    return {
      card: "border-yellow-400/35 bg-gradient-to-br from-yellow-500/[0.09] via-[var(--card-primary)] to-[var(--card-primary)] hover:border-yellow-400/55",
      badge: "text-yellow-300 bg-yellow-500/15 border-yellow-400/35",
      avatarRing: "border-yellow-400/45",
      label: "1 место",
    };
  }
  if (rank === 2) {
    return {
      card: "border-slate-300/30 bg-gradient-to-br from-slate-300/[0.2] via-[var(--card-primary)] to-[var(--card-primary)] hover:border-slate-300/50",
      badge: "text-slate-200 bg-slate-400/15 border-slate-300/30",
      avatarRing: "border-slate-300/40",
      label: "2 место",
    };
  }
  return {
    card: "border-[#e59258]/35 bg-gradient-to-br from-[#e59258]/[0.08] via-[var(--card-primary)] to-[var(--card-primary)] hover:border-[#e59258]/55",
    badge: "text-[#e59258] bg-[#e59258]/15 border-[#e59258]/35",
    avatarRing: "border-[#e59258]/40",
    label: "3 место",
  };
};

export const RatingPodiumCard = memo(
  ({ user, rank, sortBy = "rating", className = "" }: RatingPodiumCardProps) => {
    const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
    const avatarSrc = user.avatar?.trim() || "";
    const showAvatarImage = Boolean(avatarSrc) && failedAvatarUrl !== avatarSrc;

    const styles = getPodiumStyles(rank);
    const experienceYears = Number(user.experience ?? 0);
    const completedProjects = Number(user.completedProjectsCount ?? 0);
    const ratingValue = Number(user.rating ?? 0);
    const levelLabel = user.level ? LEVEL_LABELS[user.level] ?? user.level : null;
    const techList = Array.isArray(user.techStack) ? user.techStack : [];
    const specialization = user.specialization?.trim();

    return (
      <div
        className={`group min-h-[196px] sm:h-[196px] flex flex-col justify-between p-4 rounded-2xl border transition-colors duration-200 cursor-pointer overflow-hidden ${styles.card} ${className}`}
      >
        {/* Верхняя строка: место и рейтинг */}
        <div className="flex items-center justify-between gap-2 h-6 shrink-0">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border text-xs font-semibold tabular-nums ${styles.badge}`}
            aria-label={styles.label}
          >
            <FiAward className="w-3.5 h-3.5 shrink-0" />#{rank}
          </span>

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-200 tabular-nums">
            <FiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
            {ratingValue}
          </span>
        </div>

        {/* Аватар и имя */}
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-12 h-12 rounded-full bg-white/[0.06] overflow-hidden border shrink-0 ${styles.avatarRing}`}
          >
            {showAvatarImage ? (
              <Image
                width={48}
                height={48}
                src={avatarSrc}
                alt={user.name || "Пользователь"}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={() => setFailedAvatarUrl(avatarSrc)}
                unoptimized
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600/30 to-indigo-600/30 text-blue-200 font-semibold text-sm select-none"
                aria-hidden="true"
              >
                {getUserInitials(user.name)}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <h3 className="text-white font-semibold truncate text-sm sm:text-base group-hover:text-blue-400 transition-colors">
              {user.name || "Пользователь"}
            </h3>
            <div className="flex items-center gap-1.5 min-w-0 h-4">
              <span className="shrink-0">
                <RoleBadge role={user.role} />
              </span>
              {levelLabel && (
                <>
                  <span className="text-gray-600 shrink-0" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs text-gray-400 truncate">
                    {levelLabel}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Специализация фиксированной высоты */}
        <p
          className={`text-xs truncate h-4 leading-4 ${
            specialization ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {specialization || "Специализация не указана"}
        </p>

        {/* Метрики и технологии */}
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2 text-xs tabular-nums h-5 items-center">
            <div
              className={`inline-flex items-center gap-1 truncate ${
                sortBy === "rating" ? "text-amber-300 font-semibold" : "text-gray-400"
              }`}
              title="Рейтинг"
            >
              <FiStar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{ratingValue}</span>
            </div>
            <div
              className={`inline-flex items-center gap-1 truncate ${
                sortBy === "projects" ? "text-blue-300 font-semibold" : "text-gray-400"
              }`}
              title="Завершённые проекты"
            >
              <FiBriefcase className="w-3.5 h-3.5 shrink-0" />
              <span>{completedProjects} пр.</span>
            </div>
            <div
              className={`inline-flex items-center gap-1 truncate ${
                sortBy === "experience"
                  ? "text-emerald-300 font-semibold"
                  : "text-gray-400"
              }`}
              title="Опыт"
            >
              <FiClock className="w-3.5 h-3.5 shrink-0" />
              <span>{formatExperience(experienceYears)}</span>
            </div>
          </div>

          <CardTechStackList techStack={techList} maxVisible={4} size={18} />
        </div>
      </div>
    );
  },
);

RatingPodiumCard.displayName = "RatingPodiumCard";

export default RatingPodiumCard;

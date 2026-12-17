"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import {
  FiAward,
  FiBriefcase,
  FiExternalLink,
  FiFileText,
  FiFolder,
  FiGithub,
  FiGlobe,
  FiMapPin,
  FiStar,
} from "react-icons/fi";
import { User } from "@/api/auth/types";
import { getRoleColor, getRoleText } from "@/helpers/helpers";
import { getInitials, safeHttpHref } from "../utils";
import { UserAvatar } from "@/components/ui/UserAvatar";

interface ProfileIdentityCardProps {
  user: User;
  projectsCount: number;
  articlesCount: number;
  topRightAction?: ReactNode;
  avatarBadgeSlot?: ReactNode;
  avatarPreviewUrl?: string | null;
  articlesHref?: string;
  onArticlesClick?: () => void;
  showContactLinks?: boolean;
  bottomSlot?: ReactNode;
}

export const ProfileIdentityCard = ({
  user,
  projectsCount,
  articlesCount,
  topRightAction,
  avatarBadgeSlot,
  avatarPreviewUrl,
  articlesHref,
  onArticlesClick,
  showContactLinks = false,
  bottomSlot,
}: ProfileIdentityCardProps) => {
  const [imageError, setImageError] = useState(false);

  const resolvedAvatar = avatarPreviewUrl ?? user.avatar;

  useEffect(() => {
    setImageError(false);
  }, [resolvedAvatar]);

  const hasValidAvatar =
    typeof resolvedAvatar === "string" &&
    resolvedAvatar.trim().length > 0 &&
    !imageError;

  const initials = getInitials(user.name, user.email);

  return (
    <div className="  rounded-2xl border  card-primary p-0">
      <div className="relative p-5 sm:p-6">
        {topRightAction && (
          <div className="absolute top-4 right-4 z-20">{topRightAction}</div>
        )}
        {/* Identity */}
        <div className=" flex flex-row lg:flex-col items-center gap-4 lg:gap-4 text-left lg:text-center">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="rounded-full p-1 bg-gradient-to-br from-blue-500 via-indigo-500 to-blue-400 shadow-lg shadow-blue-500/15">
              <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-42 lg:h-42 rounded-full overflow-hidden bg-[#202633] ring-2 ring-[#171a21] flex items-center justify-center">
                {hasValidAvatar ? (
                  <UserAvatar
                    src={resolvedAvatar!.trim()}
                    alt={user.name || "Аватар"}
                    className="w-full h-full object-cover"
                    priority
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-2xl sm:text-3xl font-bold text-white select-none">
                    {initials}
                  </span>
                )}
              </div>
            </div>
            {avatarBadgeSlot}
          </div>

          {/* User information */}
          <div className="min-w-0 flex-1 lg:w-full">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight truncate">
              {user.name || "Без имени"}
            </h2>

            {/* Role and level */}
            <div className="flex flex-wrap items-center lg:justify-center gap-2 mt-3">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border ${getRoleColor(
                  user.role,
                )}`}
              >
                <FiAward className="w-3.5 h-3.5" />
                {getRoleText(user.role)}
              </span>

              {user.level && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-gray-800/70 text-gray-300 border border-gray-700/70">
                  <FiBriefcase className="w-3.5 h-3.5" />
                  {user.level}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-4 mt-5 pt-4 border-t border-gray-800/80">
          <div className="flex flex-col items-center gap-1 border-r border-gray-800/80">
            <div className="flex items-center gap-1.5 text-white">
              <FiStar className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-lg font-bold tabular-nums">
                {user.rating ?? 0}
              </span>
            </div>
            <span className="text-[11px] sm:text-xs text-gray-500">
              Рейтинг
            </span>
          </div>

          <div className="flex flex-col items-center gap-1 border-r border-gray-800/80">
            <div className="flex items-center gap-1.5 text-white">
              <FiFolder className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-lg font-bold tabular-nums">
                {projectsCount}
              </span>
            </div>
            <span className="text-[11px] sm:text-xs text-gray-500">
              Проектов
            </span>
          </div>

          <div className="flex flex-col items-center gap-1 border-r border-gray-800/80">
            <div className="flex items-center gap-1.5 text-white">
              <FiBriefcase className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-lg font-bold tabular-nums">
                {user.experience ?? 0}
              </span>
            </div>
            <span className="text-[11px] sm:text-xs text-gray-500">
              Лет опыта
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5 text-white">
              <FiFileText className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-lg font-bold tabular-nums">
                {articlesCount}
              </span>
            </div>
            <span className="text-[11px] sm:text-xs text-gray-500">Статей</span>
          </div>
        </div>

        {/* Additional content */}
        {bottomSlot && (
          <div className="mt-5 pt-4 border-t border-gray-800/80">
            {bottomSlot}
          </div>
        )}
      </div>
    </div>
  );
};

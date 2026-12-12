"use client";

import Image from "next/image";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { FiExternalLink, FiGithub, FiMapPin } from "react-icons/fi";
import { User } from "@/api/auth/types";
import { getRoleColor, getRoleText } from "@/helpers/helpers";
import { getInitials, safeHttpHref } from "../utils";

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
  const githubHref = showContactLinks ? safeHttpHref(user.github) : undefined;
  const websiteHref = showContactLinks ? safeHttpHref(user.myWebSite) : undefined;

  return (
    <div className="card-primary p-4 sm:p-5 relative">
      {topRightAction ? (
        <div className="flex justify-end mb-1">{topRightAction}</div>
      ) : null}

      <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-3 text-left lg:text-center">
        <div className="relative shrink-0">
          <div className="w-30 h-30 sm:w-34 sm:h-34 lg:w-38 lg:h-38 rounded-full bg-gradient-to-br from-blue-600/80 to-indigo-700/80 border border-gray-700/70 flex items-center justify-center overflow-hidden">
            {hasValidAvatar ? (
              <Image
                width={150}
                height={150}
                src={resolvedAvatar!}
                alt={user.name || "Аватар"}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
                unoptimized
              />
            ) : (
              <span className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white select-none">
                {initials}
              </span>
            )}
          </div>
          {avatarBadgeSlot}
        </div>

        <div className="min-w-0 flex-1 lg:w-full">
          <h2 className="text-lg sm:text-2xl font-bold text-white truncate">
            {user.name || "Без имени"}
          </h2>

          {user.specialization && (
            <p className="text-xs sm:text-sm text-gray-400 truncate mt-0.5">
              {user.specialization}
            </p>
          )}

          <div className="flex flex-wrap items-center lg:justify-center gap-2 mt-2">
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-medium border ${getRoleColor(
                user.role,
              )}`}
            >
              {getRoleText(user.role)}
            </span>
            {user.level && (
              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-gray-800/80 text-gray-300 border border-gray-700/60">
                {user.level}
              </span>
            )}
          </div>

          {user.location && (
            <p className="flex items-center lg:justify-center gap-1.5 text-xs text-gray-500 mt-2 truncate">
              <FiMapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{user.location}</span>
            </p>
          )}
        </div>
      </div>

      {(githubHref || websiteHref) && (
        <div className="flex flex-wrap items-center lg:justify-center gap-3 mt-4 pt-3 border-t border-gray-800/80 text-xs">
          {githubHref && (
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
            >
              <FiGithub className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}
          {websiteHref && (
            <a
              href={websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              <span>Сайт</span>
            </a>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 border-t border-gray-800 mt-4 pt-4 text-center">
        <div className="pb-3 pr-2 border-r border-b border-gray-800/80">
          <p className="text-white font-semibold tabular-nums text-base">
            {user.rating ?? 0}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">Рейтинг</p>
        </div>

        <div className="pb-3 pl-2 border-b border-gray-800/80">
          <p className="text-white font-semibold tabular-nums text-base">
            {projectsCount}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">Проектов</p>
        </div>

        <div className="pt-3 pr-2 border-r border-gray-800/80">
          <p className="text-white font-semibold tabular-nums text-base">
            {user.experience ?? 0}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">Лет опыта</p>
        </div>

        {articlesHref ? (
          <Link
            href={articlesHref}
            className="pt-3 pl-2 group block rounded-br-lg hover:bg-gray-800/30 transition-colors"
          >
            <p className="text-white font-semibold tabular-nums text-base group-hover:text-blue-400 transition-colors">
              {articlesCount}
            </p>
            <p className="text-gray-500 text-xs mt-0.5 group-hover:text-gray-400 transition-colors">
              Статей
            </p>
          </Link>
        ) : onArticlesClick ? (
          <button
            type="button"
            onClick={onArticlesClick}
            className="pt-3 pl-2 group text-center rounded-br-lg hover:bg-gray-800/30 transition-colors cursor-pointer"
          >
            <p className="text-white font-semibold tabular-nums text-base group-hover:text-blue-400 transition-colors">
              {articlesCount}
            </p>
            <p className="text-gray-500 text-xs mt-0.5 group-hover:text-gray-400 transition-colors">
              Статей
            </p>
          </button>
        ) : (
          <div className="pt-3 pl-2">
            <p className="text-white font-semibold tabular-nums text-base">
              {articlesCount}
            </p>
            <p className="text-gray-500 text-xs mt-0.5">Статей</p>
          </div>
        )}
      </div>

      {bottomSlot ? (
        <div className="mt-4 pt-4 border-t border-gray-800/80">{bottomSlot}</div>
      ) : null}
    </div>
  );
};

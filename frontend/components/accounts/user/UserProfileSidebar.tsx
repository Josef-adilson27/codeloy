"use client";

import { User } from "@/api/auth/types";
import { TechnologiesList } from "@/components/ui/TechnologiesList";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { getRoleColor, getRoleText } from "@/helpers/helpers";
import Image from "next/image";
import { useState } from "react";
import {
  FiCalendar,
  FiCode,
  FiExternalLink,
  FiGithub,
  FiGlobe,
  FiMapPin,
  FiMessageSquare,
} from "react-icons/fi";
import InviteUserButton from "./InvteUserButton";
import { formatRuDate, normalizeStringList, safeHttpHref } from "./utils";
import { useRoleProjects } from "@/hooks/useRoleProjects";

interface UserProfileSidebarProps {
  user: User;

  articlesCount?: number;
  onArticlesClick?: () => void;
}

export const UserProfileSidebar = ({
  user,

  articlesCount,
  onArticlesClick,
}: UserProfileSidebarProps) => {
  
  const { detailedProjects } = useRoleProjects(user);
  const { user: currentUser } = useAppUserData();
  const [imageError, setImageError] = useState(false);

  const initials = (user.name || user.email || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const hasValidAvatar =
    typeof user.avatar === "string" &&
    user.avatar.trim().length > 0 &&
    !imageError;

  const techList = normalizeStringList(user.techStack);
  const languagesList = normalizeStringList(user.languages);

  const githubHref = safeHttpHref(user.github);
  const websiteHref = safeHttpHref(user.myWebSite);

  const projectsCount =
    user.completedProjectsCount ||
    detailedProjects.length ||
    user.projects?.length ||
    0;
  const resolvedArticlesCount = articlesCount ?? user.articlesCount ?? 0;

  const canInvite =
    currentUser?.role === "TEAMLEAD" &&
    currentUser?.id !== user.id &&
    user.role !== "ADMIN";

  const joinedLabel = formatRuDate(user.joinedAt);

  return (
    <div className="space-y-4">
      {/* Карточка профиля (визуально согласована с AccountAvatarCard) */}
      <div className="card-primary p-4 sm:p-5">
        <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-3 text-left lg:text-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br from-blue-600/80 to-indigo-700/80 border border-gray-700/70 flex items-center justify-center overflow-hidden shrink-0">
            {hasValidAvatar ? (
              <Image
                width={112}
                height={112}
                src={user.avatar}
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

          <div className="min-w-0 flex-1 lg:w-full">
            <h2 className="text-lg sm:text-xl font-bold text-white truncate">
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

        {/* Метрики */}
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

          {onArticlesClick ? (
            <button
              type="button"
              onClick={onArticlesClick}
              className="pt-3 pl-2 group text-center rounded-br-lg hover:bg-gray-800/30 transition-colors cursor-pointer"
            >
              <p className="text-white font-semibold tabular-nums text-base group-hover:text-blue-400 transition-colors">
                {resolvedArticlesCount}
              </p>
              <p className="text-gray-500 text-xs mt-0.5 group-hover:text-gray-400 transition-colors">
                Статей
              </p>
            </button>
          ) : (
            <div className="pt-3 pl-2">
              <p className="text-white font-semibold tabular-nums text-base">
                {resolvedArticlesCount}
              </p>
              <p className="text-gray-500 text-xs mt-0.5">Статей</p>
            </div>
          )}
        </div>

        {canInvite && (
          <div className="mt-4 pt-4 border-t border-gray-800/80">
            <InviteUserButton userId={user.id} />
          </div>
        )}
      </div>

      {/* Стек технологий и языки */}
      <div className="card-primary p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <FiCode className="w-4 h-4 text-blue-400" />
            Стек технологий
          </h3>
          {techList.length > 0 && (
            <span className="text-xs text-gray-500 tabular-nums">
              {techList.length}
            </span>
          )}
        </div>

        {techList.length > 0 ? (
          <TechnologiesList techStack={techList} />
        ) : (
          <p className="text-xs text-gray-500">Технологии не указаны</p>
        )}

        {languagesList.length > 0 && (
          <div className="pt-3 border-t border-gray-800/80 space-y-2">
            <p className="text-xs font-medium text-gray-400 flex items-center gap-1.5">
              <FiGlobe className="w-3.5 h-3.5 text-gray-500" />
              Языки
            </p>
            <div className="flex flex-wrap gap-1.5">
              {languagesList.map((lang) => (
                <span
                  key={lang}
                  className="px-2.5 py-1 text-xs rounded-md bg-gray-800/60 text-gray-300 border border-gray-700/60"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        )}

        {(joinedLabel || user.reviewsCount > 0) && (
          <div className="pt-3 border-t border-gray-800/80 space-y-1.5 text-xs text-gray-500">
            {joinedLabel && (
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5">
                  <FiCalendar className="w-3.5 h-3.5" />
                  На платформе
                </span>
                <span className="text-gray-300 tabular-nums">
                  {joinedLabel}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5">
                <FiMessageSquare className="w-3.5 h-3.5" />
                Отзывов
              </span>
              <span className="text-gray-300 tabular-nums">
                {user.reviewsCount ?? 0}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

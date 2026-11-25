"use client";

import { User } from "@/api/auth/types";
import { EditableSection } from "@/components/common/form/EditableSection";
import { FiExternalLink, FiGithub, FiUser } from "react-icons/fi";
import {
  formatRuDate,
  normalizeStringList,
  RoleProjectsPayload,
  safeHttpHref,
} from "./types";
import { UserProfileStatsCard } from "./UserProfileStatsCard";


interface UserOverviewTabProps {
  user: User;
  roleProjects: RoleProjectsPayload;
}

export const UserOverviewTab = ({
  user,
  roleProjects,
}: UserOverviewTabProps) => {
  const githubHref = safeHttpHref(user.github);
  const websiteHref = safeHttpHref(user.myWebSite);
  const techDisplay = normalizeStringList(user.techStack).join(", ");
  const languagesDisplay = normalizeStringList(user.languages).join(", ");
  const joinedDate = formatRuDate(user.joinedAt);

  return (
    <div className="space-y-5">
      <UserProfileStatsCard user={user} roleProjects={roleProjects} />

      <EditableSection
        title="Основная информация"
        subtitle="Публичные сведения профиля"
        icon={FiUser}
      >
        <div className="space-y-5">
          {user.bio?.trim() && (
            <div className="p-3.5 rounded-lg bg-gray-900/50 border border-gray-800/80">
              <p className="text-xs font-medium text-gray-500 mb-1">О себе</p>
              <p className="text-sm text-gray-200 whitespace-pre-line leading-relaxed">
                {user.bio}
              </p>
            </div>
          )}

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <dt className="text-xs text-gray-500">Имя и фамилия</dt>
              <dd className="text-sm text-white font-medium mt-0.5 break-words">
                {user.name || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Специализация</dt>
              <dd className="text-sm text-white font-medium mt-0.5 break-words">
                {user.specialization || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Уровень</dt>
              <dd className="text-sm text-white font-medium mt-0.5">
                {user.level || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Опыт работы</dt>
              <dd className="text-sm text-white font-medium mt-0.5 tabular-nums">
                {user.experience !== undefined &&
                user.experience !== null &&
                user.experience !== ""
                  ? `${user.experience} лет`
                  : "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Местоположение</dt>
              <dd className="text-sm text-white font-medium mt-0.5 break-words">
                {user.location || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Дата регистрации</dt>
              <dd className="text-sm text-white font-medium mt-0.5 tabular-nums">
                {joinedDate || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">GitHub</dt>
              <dd className="text-sm mt-0.5 break-all">
                {githubHref ? (
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <FiGithub className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate max-w-[240px]">
                      {user.github}
                    </span>
                  </a>
                ) : (
                  <span className="text-gray-500">—</span>
                )}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Веб-сайт</dt>
              <dd className="text-sm mt-0.5 break-all">
                {websiteHref ? (
                  <a
                    href={websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate max-w-[240px]">
                      {user.myWebSite}
                    </span>
                  </a>
                ) : (
                  <span className="text-gray-500">—</span>
                )}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Языки</dt>
              <dd className="text-sm text-white font-medium mt-0.5">
                {languagesDisplay || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Стек</dt>
              <dd className="text-sm text-white font-medium mt-0.5">
                {techDisplay || "—"}
              </dd>
            </div>
          </dl>
        </div>
      </EditableSection>
    </div>
  );
};
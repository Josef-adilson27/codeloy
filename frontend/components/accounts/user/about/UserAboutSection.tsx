"use client";


import { FiExternalLink, FiGithub, FiUser } from "react-icons/fi";
import { User } from "@/api/auth/types";
import { ProfileSectionWrapper_shared } from "../../shared/ProfileSectionWrapper_shared";

const formatListDisplay = (value?: string | string[] | null): string => {
  if (Array.isArray(value)) return value.filter(Boolean).join(", ");
  if (typeof value === "string") return value;
  return "";
};

export const UserAboutSection = ({ user }: { user: User }) => {
  const languagesDisplay = formatListDisplay(user.languages);
  const techStackDisplay = formatListDisplay(user.techStack);

  return (
    <ProfileSectionWrapper_shared
      title="Основная информация"
      subtitle="Cведения пользователе"
      icon={FiUser}
      headerAction={""}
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
            <dt className="text-xs text-gray-500">Возраст</dt>
            <dd className="text-sm text-white font-medium mt-0.5 tabular-nums">
              {user.age || "—"}
            </dd>
          </div>

          <div>
            <dt className="text-xs text-gray-500">GitHub</dt>
            <dd className="text-sm mt-0.5 break-all">
              {user.github ? (
                <a
                  href={user.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <FiGithub className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate max-w-[240px]">{user.github}</span>
                </a>
              ) : (
                <span className="text-gray-500">—</span>
              )}
            </dd>
          </div>

          <div>
            <dt className="text-xs text-gray-500">Веб-сайт</dt>
            <dd className="text-sm mt-0.5 break-all">
              {user.myWebSite ? (
                <a
                  href={user.myWebSite}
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
              {techStackDisplay || "—"}
            </dd>
          </div>
        </dl>
      </div>
    </ProfileSectionWrapper_shared>
  );
};

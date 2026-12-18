"use client";

import { FiExternalLink, FiGithub } from "react-icons/fi";
import { User } from "@/api/auth/types";
import { formatListDisplay, safeHttpHref } from "../utils";
import { TechStackTextList } from "@/components/ui/techStackLists/TechStackTextList";
import { normalizeTechnolgiesList } from "@/constants/technologies";

export const ProfileAboutView = ({ user }: { user: User }) => {
  const fieldNotDefined = "Не указано";

  const languagesDisplay = formatListDisplay(user.languages);
  const techStackList = normalizeTechnolgiesList(user.techStack);
    const specializationList = normalizeTechnolgiesList(user.specialization);
  const githubHref = safeHttpHref(user.github);
  const websiteHref = safeHttpHref(user.myWebSite);

  return (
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
            {user.name || fieldNotDefined}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-gray-500">Специализация</dt>
          <dd className="text-sm text-white font-medium mt-0.5 break-words">
            <TechStackTextList
              techStack={specializationList}
              variant="inline"
              size="sm"
              emptyText={fieldNotDefined}
              className="text-white font-medium"
            />
          </dd>
        </div>

        <div>
          <dt className="text-xs text-gray-500">Уровень</dt>
          <dd className="text-sm text-white font-medium mt-0.5">
            {user.level || fieldNotDefined}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-gray-500">Опыт работы</dt>
          <dd className="text-sm text-white font-medium mt-0.5 tabular-nums">
            {user.experience || fieldNotDefined}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-gray-500">Местоположение</dt>
          <dd className="text-sm text-white font-medium mt-0.5 break-words">
            {user.location || fieldNotDefined}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-gray-500">Возраст</dt>
          <dd className="text-sm text-white font-medium mt-0.5 tabular-nums">
            {user.age || fieldNotDefined}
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
                <span className="truncate max-w-[240px]">{user.github}</span>
              </a>
            ) : (
              <span className="">{fieldNotDefined}</span>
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
                <span className="truncate max-w-[240px]">{user.myWebSite}</span>
              </a>
            ) : (
              <span className="">{fieldNotDefined}</span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-gray-500">Языки</dt>
          <dd className="text-sm text-white font-medium mt-0.5">
            {languagesDisplay || fieldNotDefined}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-gray-500">Стек технологий</dt>
          <dd className="text-sm text-white font-medium mt-0.5 break-words">
            <TechStackTextList
              techStack={techStackList}
              variant="inline"
              maxVisible={5}
              size="sm"
              emptyText={fieldNotDefined}
              className="text-white font-medium"
            />
          </dd>
        </div>
      </dl>
    </div>
  );
};

"use client";
import { useMemo } from "react";
import { FiCalendar, FiCode, FiGlobe, FiMessageSquare } from "react-icons/fi";
import { User } from "@/api/auth/types";

import { formatRuDate, normalizeStringList } from "../utils";
import TechStackTextList from "@/components/ui/techStackLists/TechStackTextList";

interface ProfileTechStackCardProps {
  user: User;
  showCompleteness?: boolean;
  showPlatformMeta?: boolean;
}

export const ProfileTechStackCard = ({
  user,
  showCompleteness = false,
  showPlatformMeta = false,
}: ProfileTechStackCardProps) => {
  const techList = normalizeStringList(user.techStack);
  const languagesList = normalizeStringList(user.languages);
  const joinedLabel = showPlatformMeta ? formatRuDate(user.joinedAt) : null;

  const completeness = useMemo(() => {
    if (!showCompleteness) return 0;
    const checks = [
      Boolean(user.name?.trim()),
      Boolean(user.bio?.trim()),
      Boolean(user.specialization?.trim()),
      Boolean(user.location?.trim()),
      Boolean(techList.length),
      Boolean(user.github?.trim()),
      Boolean(user.avatar?.trim()),
    ];
    const filled = checks.filter(Boolean).length;
    return Math.round((filled / checks.length) * 100);
  }, [showCompleteness, user, techList.length]);

  return (
    <div className="space-y-4">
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


       <TechStackTextList techStack={techList} />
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

        {showPlatformMeta && (joinedLabel || user.reviewsCount > 0) && (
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

      {showCompleteness && (
        <div className="card-primary p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-400 font-medium">
              Заполненность профиля
            </span>
            <span className="text-white font-semibold tabular-nums">
              {completeness}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-gray-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-300"
              style={{ width: `${completeness}%` }}
            />
          </div>
          {completeness < 100 && (
            <p className="text-xs text-gray-500">
              Добавьте био, стек и ссылки, чтобы профиль чаще находили команды.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

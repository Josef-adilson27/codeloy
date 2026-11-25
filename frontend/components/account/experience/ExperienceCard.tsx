"use client";
import { FiCalendar, FiEdit2, FiExternalLink, FiMapPin, FiTrash2 } from "react-icons/fi";
import { UserExperienceType } from "./types";
import { calculateDuration, formatPeriod } from "./utils";

interface ExperienceCardProps {
  experience: UserExperienceType;
  onEdit?: (exp: UserExperienceType, id: string) => void;
  onDelete?: (id: string) => void;
}

export const ExperienceCard = ({
  experience,
  onEdit,
  onDelete,
}: ExperienceCardProps) => {
  const hasCompanyUrl =
    typeof experience.companyUrl === "string" &&
    /^https?:\/\//i.test(experience.companyUrl.trim());
  const canManage = Boolean(onEdit || onDelete);

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition group">
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-base sm:text-lg font-semibold text-white first-letter:uppercase truncate">
                {hasCompanyUrl ? (
                  <a
                    href={experience.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>{experience.companyName}</span>
                    <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ) : (
                  experience.companyName
                )}
              </h4>
              {experience.isCurrent && (
                <span className="px-2 py-0.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-md text-xs font-medium">
                  Текущая
                </span>
              )}
            </div>
            <p className="text-sm text-gray-300 mt-0.5">
              {experience.position}
            </p>
          </div>

          {canManage && (
            <div className="flex items-center gap-1 shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity">
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(experience, experience.id as string)}
                  className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition"
                  title="Редактировать"
                  aria-label={`Редактировать ${experience.companyName}`}
                >
                  <FiEdit2 className="w-4 h-4" />
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(experience.id as string)}
                  className="p-2 rounded-lg hover:bg-red-500/15 text-gray-400 hover:text-red-400 transition"
                  title="Удалить"
                  aria-label={`Удалить ${experience.companyName}`}
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Мета */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-gray-500">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <FiCalendar className="w-3.5 h-3.5 shrink-0" />
            {formatPeriod(
              experience.startDate,
              experience.endDate,
              experience.isCurrent,
            )}
          </span>
          <span className="text-gray-700">·</span>
          <span className="tabular-nums">
            {calculateDuration(experience.startDate, experience.endDate)}
          </span>
          {experience.location && (
            <>
              <span className="text-gray-700">·</span>
              <span className="inline-flex items-center gap-1">
                <FiMapPin className="w-3.5 h-3.5 shrink-0" />
                {experience.location}
              </span>
            </>
          )}
        </div>

        {experience.description && (
          <p className="text-sm text-gray-400 mt-1 leading-relaxed line-clamp-3">
            {experience.description}
          </p>
        )}

        {experience.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {experience.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
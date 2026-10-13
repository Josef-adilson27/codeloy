// components/profile/experience/ExperienceCard.tsx
'use client';

import {
  FaBriefcase,
  FaMapPin,
  FaCalendar,
  FaPen,
  FaTrash,
} from 'react-icons/fa6';
import { UserExperienceType } from './types';
import { CompanyLogo } from './CompanyLogo';
import { calculateDuration, formatPeriod } from './utils';

interface ExperienceCardProps {
  experience: UserExperienceType;
  isOwner: boolean;
  onEdit: (exp: UserExperienceType) => void;
  onDelete: (id: string) => void;
}

export const ExperienceCard = ({
  experience,
  isOwner,
  onEdit,
  onDelete,
}: ExperienceCardProps) => {
  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4 hover:border-gray-600/50 transition group">
      <div className="flex gap-4">
        {/* 🎨 Логотип (3 источника) */}
        <CompanyLogo
          companyName={experience.companyName}
          companyLogo={experience.companyLogo}
          companyUrl={experience.companyUrl}
        />

        {/* Инфо */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-white font-medium">
                  {experience.companyName}
                </h4>
                {experience.isCurrent && (
                  <span className="px-2 py-0.5 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Сейчас
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-300 mt-0.5">
                {experience.position}
              </p>
            </div>

            {isOwner && (
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                <button
                  type="button"
                  onClick={() => onEdit(experience)}
                  className="p-1.5 rounded-lg hover:bg-gray-700/50 text-gray-400 hover:text-white transition"
                  title="Редактировать"
                >
                  <FaPen className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(experience.id)}
                  className="p-1.5 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition"
                  title="Удалить"
                >
                  <FaTrash className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Мета */}
          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <FaCalendar className="w-3 h-3" />
              {formatPeriod(
                experience.startDate,
                experience.endDate,
                experience.isCurrent,
              )}
            </span>
            <span className="text-gray-600">•</span>
            <span>
              {calculateDuration(experience.startDate, experience.endDate)}
            </span>
            {experience.location && (
              <>
                <span className="text-gray-600">•</span>
                <span className="flex items-center gap-1">
                  <FaMapPin className="w-3 h-3" />
                  {experience.location}
                </span>
              </>
            )}
          </div>

          {experience.description && (
            <p className="text-sm text-gray-400 mt-2 line-clamp-2">
              {experience.description}
            </p>
          )}

          {experience.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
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
    </div>
  );
};
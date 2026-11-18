import Image from "next/image";


import RoleBadge from "./RoleBadge";
import { FiBriefcase, FiChevronRight, FiStar, FiUsers } from "react-icons/fi";
import { FaMapPin } from "react-icons/fa6";
import { User } from "@/api/auth/types";

interface UserCardProps {
  user: User;
  rank?: number;
  variant?: "default" | "compact" | "detailed";
  showStats?: boolean;
  className?: string;
}

/** Русская плюрализация: 1 год / 2 года / 5 лет */
const plural = (n: number, [one, few, many]: [string, string, string]) => {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
};

const formatExperience = (years: number) =>
  `${years} ${plural(years, ["год", "года", "лет"])}`;

const formatProjects = (count: number) =>
  `${count} ${plural(count, ["проект", "проекта", "проектов"])}`;

const getRankColor = (rank: number) => {
  if (rank === 1)
    return "text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.3)]";
  if (rank === 2) return "text-gray-300";
  if (rank === 3) return "text-amber-600";
  return "text-gray-600";
};

const getRankBadge = (rank: number) => {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return `#${rank}`;
};

export const UserCard = ({
  user,
  rank,
  variant = "default",
  showStats = true,
  className = "",
}: UserCardProps) => {
  const isCompact = variant === "compact";
  const showDetails = showStats && !isCompact;
  const showTechStack = !isCompact;
  const techLimit = variant === "detailed" ? Infinity : 4;

  const projectsCount = user.completedProjectsCount ?? 0;
  const techStack = user.techStack ?? [];

  return (
    <div
      className={`
        group relative flex items-center gap-4 p-4 rounded-xl
        card-primary
        border border-gray-700/30
        hover:border-primary/30 hover:bg-gray-800/40
        transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-primary/5
        cursor-pointer
        ${isCompact ? "gap-3 p-3" : ""}
        ${className}
      `}
    >
      {/* Ранг */}
      {rank != null && (
        <div
          aria-label={`${rank} место`}
          className={`
            flex-shrink-0 w-10 text-center font-bold text-lg
            transition-all duration-300
            ${getRankColor(rank)}
            group-hover:scale-110
            ${isCompact ? "w-7 text-base" : ""}
          `}
        >
          <span aria-hidden="true">{getRankBadge(rank)}</span>
          <span className="sr-only">{rank} место</span>
        </div>
      )}

      {/* Аватар */}
      <div className="relative flex-shrink-0">
        <div
          className={`
            rounded-full bg-gradient-to-br from-gray-700 to-gray-600
            overflow-hidden ring-2 ring-gray-700/50 group-hover:ring-primary/40
            transition-all duration-300
            ${isCompact ? "w-10 h-10" : "w-14 h-14"}
          `}
        >
          <Image
            width={100}
            height={100}
            src={user.avatar || "/default-avatar.png"}
            alt={user.name || "Пользователь"}
            className="w-full h-full object-cover"
            unoptimized
          />
        </div>
      </div>

      {/* Информация */}
      <div className="flex-1 min-w-0 space-y-1.5">
        {/* Имя и роль */}
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-white font-semibold truncate text-base">
            {user.name || "Пользователь"}
          </h3>
          {RoleBadge(user)}
        </div>

        {/* Детали */}
        {showDetails && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {/* Рейтинг */}
            <div
              className="flex items-center gap-1 bg-yellow-500/10 px-2 py-0.5 rounded-full"
              title={`Рейтинг: ${user.rating ?? 0}`}
            >
              <FiStar
                aria-hidden="true"
                className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500"
              />
              <span className="text-sm font-medium text-white">
                {user.rating ?? 0}
              </span>
            </div>

            {/* Проекты */}
            <div className="flex items-center gap-1 text-gray-400">
              <FiUsers aria-hidden="true" className="w-3.5 h-3.5" />
              <span className="text-sm">{formatProjects(projectsCount)}</span>
            </div>

            {/* Опыт */}
            {user.experience && (
              <div className="flex items-center gap-1 text-gray-400">
                <FiBriefcase aria-hidden="true" className="w-3.5 h-3.5" />
                <span className="text-sm">
                  {formatExperience(+user.experience)}
                </span>
              </div>
            )}

            {/* Локация */}
            {user.location && (
              <div className="flex items-center gap-1 text-gray-400" title={user.location}>
                <FaMapPin aria-hidden="true" className="w-3.5 h-3.5" />
                <span className="text-sm truncate max-w-[100px]">
                  {user.location}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Технологии */}
        {showTechStack &&
          (user.techStack ? (
            techStack.length > 0 && (
              <ul aria-label="Технологии" className="flex flex-wrap gap-1.5 mt-1">
                {techStack.slice(0, techLimit).map((tech) => (
                  <li
                    key={tech}
                    title={tech}
                    className="max-w-[160px] truncate px-2 py-0.5 text-xs rounded-full bg-gray-800/50 text-gray-300 border border-gray-700/50"
                  >
                    {tech}
                  </li>
                ))}
                {techStack.length > techLimit && (
                  <li
                    aria-label={`Ещё ${techStack.length - techLimit} технологий`}
                    className="px-2 py-0.5 text-xs rounded-full bg-gray-800/50 text-gray-400 border border-gray-700/50"
                  >
                    +{techStack.length - techLimit}
                  </li>
                )}
              </ul>
            )
          ) : (
            <p className="text-xs text-gray-500 italic">
              Технологии не указаны
            </p>
          ))}
      </div>

      {/* Стрелка с индикатором перехода */}
      <div className="flex flex-col items-center gap-1 flex-shrink-0">
        <div className="p-2 rounded-full bg-gray-800/50 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
          <FiChevronRight
            aria-hidden="true"
            className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors"
          />
        </div>
      </div>
    </div>
  );
};

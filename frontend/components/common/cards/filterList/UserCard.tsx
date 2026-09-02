import Image from "next/image";

import { User } from "@/types/user";
import RoleBadge from "./RoleBadge";
import { FiBriefcase, FiChevronRight, FiStar, FiUsers } from "react-icons/fi";
import { FaMapPin } from "react-icons/fa6";

interface UserCardProps {
  user: User;
  rank?: number;
  variant?: "default" | "compact" | "detailed";
  showStats?: boolean;
  className?: string;
}

export const UserCard = ({
  user,
  rank,
  variant = "default",
  showStats = true,
  className = "",
}: UserCardProps) => {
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

  // Форматирование опыта
  const formatExperience = (years: number) => {
    if (years >= 5) return `${years} лет`;
    if (years >= 2) return `${years} года`;
    return `${years} год`;
  };

  return (
    <div
      className={`
          group relative flex items-center gap-4 p-4 rounded-xl
          card-primary
          border border-gray-700/30
          hover:border-primary/30 hover:bg-gray-800/40
          transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-primary/5
          cursor-pointer
          ${className}
        `}
    >
      {/* Ранг */}
      {rank && (
        <div
          className={`
              flex-shrink-0 w-10 text-center font-bold text-lg
              transition-all duration-300
              ${getRankColor(rank)}
              group-hover:scale-110
            `}
        >
          {getRankBadge(rank)}
        </div>
      )}

      {/* Аватар */}
      <div className="relative flex-shrink-0">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 overflow-hidden ring-2 ring-gray-700/50 group-hover:ring-primary/40 transition-all duration-300">
          <Image
            width={100}
            height={100}
            src={user.avatar || "/default-avatar.png"}
            alt={user.name || "User"}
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
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {/* Рейтинг */}
          <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-0.5 rounded-full">
            <FiStar className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-medium text-white">
              {user.rating ?? 0}
            </span>
            <span className="text-xs text-gray-400">0 проектов</span>
          </div>

          {/* Проекты */}
          <div className="flex items-center gap-1 text-gray-400">
            <FiUsers className="w-3.5 h-3.5" />
            <span className="text-sm">
              {user.completedProjectsCount ?? 0} проектов
            </span>
          </div>

          {/* Опыт */}
          {user.experience && (
            <div className="flex items-center gap-1 text-gray-400">
              <FiBriefcase className="w-3.5 h-3.5" />
              <span className="text-sm">
                {formatExperience(+user.experience)}
              </span>
            </div>
          )}

          {/* Локация */}
          {user.location && (
            <div className="flex items-center gap-1 text-gray-400">
              <FaMapPin className="w-3.5 h-3.5" />
              <span className="text-sm truncate max-w-[100px]">
                {user.location}
              </span>
            </div>
          )}
        </div>

        {/* Технологии */}
        {user.techStack ? (
          user.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-1">
              {user.techStack.slice(0, 4).map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-xs rounded-full bg-gray-800/50 text-gray-300 border border-gray-700/50"
                >
                  {tech}
                </span>
              ))}
              {user.techStack.length > 4 && (
                <span className="px-2 py-0.5 text-xs rounded-full bg-gray-800/50 text-gray-400 border border-gray-700/50">
                  +{user.techStack.length - 4}
                </span>
              )}
            </div>
          )
        ) : (
          <small>Технологии не указаны</small>
        )}
      </div>
      {/* Стрелка с индикатором перехода */}
      <div className="flex flex-col items-center gap-1 flex-shrink-0">
        <div className="p-2 rounded-full bg-gray-800/50 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
          <FiChevronRight className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
        </div>
      </div>
    </div>
  );
};

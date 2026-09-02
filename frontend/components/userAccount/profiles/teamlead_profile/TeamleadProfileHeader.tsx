import { User } from "@/types/user";
import Image from "next/image";
import { FiCalendar, FiCode, FiMapPin, FiStar } from "react-icons/fi";

export const TeamleadProfileHeader = ({ user }: { user: User }) => {
  return (
    <div className="card-primary">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        {/* Аватар */}
        <div className="relative flex-shrink-0 self-center md:self-auto">
          <Image
            src={user.avatar || "/default-avatar.png"}
            alt={user.name}
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-gray-700/50"
            width={100}
            height={100}
            unoptimized
          />
        </div>

        {/* Информация */}
        <div className="flex-1 min-w-0 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white truncate max-w-full">
              {user.name}
            </h1>
            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs sm:text-sm rounded-full border border-blue-500/20 whitespace-nowrap">
              Тимлид
            </span>
            <span className="px-3 py-1 bg-gray-800/50 text-gray-400 text-xs sm:text-sm rounded-full whitespace-nowrap">
              {user.level}
            </span>
          </div>

          <p className="text-gray-400 mt-2 line-clamp-2 text-sm sm:text-base">
            {user.bio}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1.5 mt-3 text-xs sm:text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <FiMapPin className="w-4 h-4 shrink-0" />
              {user.location || "Не указан"}
            </span>
            <span className="flex items-center gap-1.5">
              <FiCalendar className="w-4 h-4 shrink-0" />
              В платформе: {new Date(user.joinedAt).toLocaleDateString("ru-RU")}
            </span>
            <span className="flex items-center gap-1.5">
              <FiCode className="w-4 h-4 shrink-0" />
              {user.techStack?.length || 0} технологий
            </span>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-1.5 mt-3">
            {user.techStack.slice(0, 6).map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 bg-gray-800/60 border border-gray-700/50 rounded-md text-xs text-gray-300"
              >
                {tech}
              </span>
            ))}
            {user.techStack?.length > 6 && (
              <span className="px-2.5 py-1 text-xs text-gray-500">
                +{user.techStack.length - 6}
              </span>
            )}
          </div>
        </div>

        {/* Рейтинг */}
        <div className="flex justify-center md:justify-end gap-8 sm:gap-10 md:gap-12 lg:gap-16 md:pr-2 pt-4 md:pt-0 border-t md:border-t-0 border-gray-800/50 md:border-none w-full md:w-auto">
          <div className="flex flex-col items-center gap-1">
            <span className="text-xl sm:text-2xl font-bold text-white">
              {user.rating}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
              Рейтинг
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-xl sm:text-2xl font-bold text-white">
              {user.reviewsCount}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
              отзывов
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-xl sm:text-2xl font-bold text-white">
              {user.completedProjectsCount}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
              Проектов
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

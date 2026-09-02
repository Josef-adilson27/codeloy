import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";

import { getRoleText } from "@/helpers/helpers";
import { User } from "@/types/user";
import Image from "next/image";

import InviteUserButton from "./InvteUserButton";
import { useModal } from "@/contexts/ModalContext";

export const DeveloperProfileHeader = ({ user }: { user: User }) => {
  const { user: currentUser } = useCurrentProfileUser();

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
      {/* Левая колонка - профиль */}
      <div className="flex flex-col items-center w-full lg:w-70 flex-shrink-0 gap-4 card-primary p-6 relative overflow-hidden group">
        <div className="relative z-10 flex flex-col items-center gap-4 w-full">
          <div className="flex items-center gap-3 bg-gray-800/50 px-4 py-1.5 rounded-full border border-gray-700/30">
            <span className="text-gray-400 text-sm">Рейтинг:</span>
            <span className="text-white font-bold text-lg flex items-center gap-1">
              <span className="text-yellow-400">★</span>
              {user.rating}
            </span>
          </div>

          <div className="relative">
            {/* Ринг вокруг аватарки */}

            <Image
              width={100}
              height={100}
              src={user.avatar}
              alt={user.name}
              className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-54 lg:h-54 rounded-full object-cover border-4 border-gray-700/50 shadow-2xl hover:scale-105 transition-transform duration-300"
              unoptimized={true}
            />
          </div>

          <div className="text-center">
            <p className="text-white font-semibold text-lg sm:text-xl">
              {user.name}
            </p>
          </div>

          {currentUser.role === "TEAMLEAD" && (
            <div className="w-full mt-2">
              <InviteUserButton userId={user.id} />
            </div>
          )}
        </div>
      </div>

      {/* Правая колонка - детали */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-20 card-primary p-4 sm:p-6 md:p-10 relative overflow-hidden group font-light">
        {/* Левая колонка данных */}
        <div className="relative z-10 flex flex-col gap-2">
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Роль:</span>
            </div>
            <p className="">{getRoleText(user.role)}</p>
          </div>
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Локация:</span>
            </div>
            <p className=" ">{user.location || "Не указан"}</p>
          </div>
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Специализация:</span>
            </div>
            <p className="">{user.specialization || "Не указана"}</p>
          </div>
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Опыт:</span>
            </div>
            <p className="">{user.experience || "Не указан"} лет</p>
          </div>
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Языки:</span>
            </div>
            <p className="">{user.languages}</p>
          </div>
        </div>

        {/* Правая колонка данных */}
        <div className="relative z-10 flex flex-col gap-2">
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Проектов завершено:</span>
            </div>
            <p className="">{user.completedProjectsCount || 0}</p>
          </div>
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Отзывов:</span>
            </div>
            <p className=" ">{user.reviewsCount || "Пока нет"}</p>
          </div>
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Мой веб сайт:</span>
            </div>
            <p className="">
              {user.myWebSite ? (
                <a
                  href={user.myWebSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 hover:underline transition-colors"
                >
                  {user.myWebSite}
                </a>
              ) : (
                "Не указан"
              )}
            </p>
          </div>
          <div className="border-b border-gray-700/30 py-2 px-3 space-y-4 ">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Дата регистрации:</span>
            </div>
            <p className="">
              {new Date(user.joinedAt).toLocaleDateString("ru-RU")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

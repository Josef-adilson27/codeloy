"use client";

import { useGetArticles } from "@/api/articles/articles.hooks";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { getRoleColor, getRoleText } from "@/helpers/helpers";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiCamera, FiExternalLink, FiGithub, FiMapPin } from "react-icons/fi";
import { toast } from "sonner";
import AccountActionsButtons from "./AccountActionsButtons";
import { useUploadUserAvatar } from "@/api/photos/photos.hooks";

export const AccountAvatarCard = () => {
  const { user, projects } = useAppUserData();
  const { data: userArticlesData } = useGetArticles(
    { authorId: user.id, limit: 1 },
    { enabled: Boolean(user?.id) },
  );

  const uploadAvatar = useUploadUserAvatar();
  const isUploading = uploadAvatar.isPending;
  const inputRef = useRef<HTMLInputElement>(null);

  const [localAvatar, setLocalAvatar] = useState<string | null>(
    user.avatar || null,
  );
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setLocalAvatar(user.avatar || null);
    setImageError(false);
  }, [user.avatar]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Пожалуйста, выберите изображение");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Файл не должен превышать 5MB");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setLocalAvatar(previewUrl);
    setImageError(false);

    try {
      await uploadAvatar.mutateAsync(file);
      toast.success("Аватар обновлён");
    } catch {
      setLocalAvatar(user.avatar || null);
      toast.error("Не удалось загрузить аватар");
    } finally {
      URL.revokeObjectURL(previewUrl);
    }
  };

  const initials = (user.name || user.email || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const hasValidAvatar =
    typeof localAvatar === "string" &&
    localAvatar.trim().length > 0 &&
    !imageError;

  const projectsCount =
    user.completedProjectsCount ?? (Array.isArray(projects) ? projects.length : 0);
  const articlesCount = userArticlesData?.total ?? user.articlesCount ?? 0;

  return (
    <div className="card-primary p-4 sm:p-5 relative">
      {/* Кнопка действий аккаунта */}
      <div className="flex justify-end mb-1">
        <AccountActionsButtons />
      </div>

      {/* Аватар + имя + роль (горизонтально на мобильных, вертикально на десктопе) */}
      <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-3 text-left lg:text-center">
        <div className="relative shrink-0">
          <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br from-blue-600/80 to-indigo-700/80 border border-gray-700/70 flex items-center justify-center overflow-hidden">
            {hasValidAvatar ? (
              <Image
                width={112}
                height={112}
                src={localAvatar!}
                alt={user.name || "Аватар"}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
                unoptimized
              />
            ) : (
              <span className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white select-none">
                {initials}
              </span>
            )}
          </div>

          <button
            type="button"
            title="Изменить аватар"
            aria-label="Изменить аватар"
            onClick={() => inputRef.current?.click()}
            disabled={isUploading}
            className="absolute -bottom-0.5 -right-0.5 p-2 bg-blue-600 rounded-full border-2 border-[#0f131b] hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiCamera className="w-3.5 h-3.5 text-white" />
          </button>

          <input
            ref={inputRef}
            title="Загрузка аватара"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        <div className="min-w-0 flex-1 lg:w-full">
          <h2 className="text-lg sm:text-xl font-bold text-white truncate">
            {user.name || "Без имени"}
          </h2>

          {user.specialization && (
            <p className="text-xs sm:text-sm text-gray-400 truncate mt-0.5">
              {user.specialization}
            </p>
          )}

          <div className="flex flex-wrap items-center lg:justify-center gap-2 mt-2">
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-medium border ${getRoleColor(
                user.role,
              )}`}
            >
              {getRoleText(user.role)}
            </span>
            {user.level && (
              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-gray-800/80 text-gray-300 border border-gray-700/60">
                {user.level}
              </span>
            )}
          </div>

          {user.location && (
            <p className="flex items-center lg:justify-center gap-1.5 text-xs text-gray-500 mt-2 truncate">
              <FiMapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{user.location}</span>
            </p>
          )}
        </div>
      </div>

      {/* Ссылки */}
      {(user.github || user.myWebSite) && (
        <div className="flex flex-wrap items-center lg:justify-center gap-3 mt-4 pt-3 border-t border-gray-800/80 text-xs">
          {user.github && (
            <a
              href={user.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
            >
              <FiGithub className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}
          {user.myWebSite && (
            <a
              href={user.myWebSite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              <span>Сайт</span>
            </a>
          )}
        </div>
      )}

      {/* Реальные метрики профиля */}
      <div className="grid grid-cols-2 border-t border-gray-800 mt-4 pt-4 text-center">
        <div className="pb-3 pr-2 border-r border-b border-gray-800/80">
          <p className="text-white font-semibold tabular-nums text-base">
            {user.rating ?? 0}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">Рейтинг</p>
        </div>

        <div className="pb-3 pl-2 border-b border-gray-800/80">
          <p className="text-white font-semibold tabular-nums text-base">
            {projectsCount}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">Проектов</p>
        </div>

        <div className="pt-3 pr-2 border-r border-gray-800/80">
          <p className="text-white font-semibold tabular-nums text-base">
            {user.experience ?? 0}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">Лет опыта</p>
        </div>

        <Link
          href="/profile/articles"
          className="pt-3 pl-2 group block rounded-br-lg hover:bg-gray-800/30 transition-colors"
        >
          <p className="text-white font-semibold tabular-nums text-base group-hover:text-blue-400 transition-colors">
            {articlesCount}
          </p>
          <p className="text-gray-500 text-xs mt-0.5 group-hover:text-gray-400 transition-colors">
            Статей
          </p>
        </Link>
      </div>
    </div>
  );
};

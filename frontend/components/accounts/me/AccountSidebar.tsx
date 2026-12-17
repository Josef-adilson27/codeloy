"use client";

import { useRef, useState } from "react";
import { FiCamera } from "react-icons/fi";
import { toast } from "sonner";
import { useGetArticles } from "@/api/articles/articles.hooks";
import { useUploadUserAvatar } from "@/api/photos/photos.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { ProfileIdentityCard } from "../shared/sidebar/ProfileIdentityCard";
import { ProfileTechStackCard } from "../shared/sidebar/ProfileTechStackCard";
import { AccountActionsButtons } from "./AccountActionsButtons";

interface AccountSidebarProps {
  projectsCount?: number;
  articlesCount?: number;
  onArticlesClick?: () => void;
}

export const AccountSidebar = ({
  projectsCount,
  articlesCount,
  onArticlesClick,
}: AccountSidebarProps) => {
  const { user, projects } = useAppUserData();
  const { data: userArticlesData } = useGetArticles(
    { authorId: user.id, limit: 1 },
    { enabled: Boolean(user?.id) && articlesCount === undefined },
  );

  const uploadAvatar = useUploadUserAvatar();
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null);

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
    setPreviewAvatar(previewUrl);

    try {
      await uploadAvatar.mutateAsync(file);
      toast.success("Аватар обновлён");
    } catch {
      toast.error("Не удалось загрузить аватар");
    } finally {
      setPreviewAvatar(null);
      URL.revokeObjectURL(previewUrl);
    }
  };

  const resolvedProjectsCount =
    projectsCount ??
    user.completedProjectsCount ??
    (Array.isArray(projects) ? projects.length : 0);
  const resolvedArticlesCount =
    articlesCount ?? userArticlesData?.total ?? user.articlesCount ?? 0;

  const avatarUploadSlot = (
    <>
      <button
        type="button"
        title="Изменить аватар"
        aria-label="Изменить аватар"
        onClick={() => inputRef.current?.click()}
        disabled={uploadAvatar.isPending}
        className="absolute -bottom-0.5 -right-[-12px] max-sm:-right-[-0px] p-2 bg-blue-600 rounded-full border-2 border-[#0f131b] hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <FiCamera className="w-5 h-5 text-white" />
      </button>

      <input
        ref={inputRef}
        title="Загрузка аватара"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </>
  );

  return (
    <div className="space-y-4">
      <ProfileIdentityCard
        user={user}
        projectsCount={resolvedProjectsCount}
        articlesCount={resolvedArticlesCount}
        topRightAction={<AccountActionsButtons />}
        avatarBadgeSlot={avatarUploadSlot}
        avatarPreviewUrl={previewAvatar}
        onArticlesClick={onArticlesClick}
        articlesHref={onArticlesClick ? undefined : "/profile/articles"}
        showContactLinks
      />
      <ProfileTechStackCard user={user} />
    </div>
  );
};

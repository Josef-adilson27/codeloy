"use client";

import { useMemo, useState } from "react";
import { FaEye, FaPlus, FaThumbsUp, FaVideo } from "react-icons/fa6";
import { toast } from "sonner";
import { User } from "@/api/auth/types";
import { YouTubeVideoResponse } from "@/api/youTube_api/types";
import {
  useDeleteUserVideo,
  useGetUserVideos,
  useUpdateUserVideo,
} from "@/api/youTube_api/youTube.hooks";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { ProfileSection } from "../layout/ProfileSection";
import { VideoCard_shared } from "./VideoCard_shared";
import { VideoFilters_shared } from "./VideoFilters_shared";
import { VideoPlayerModal_shared } from "./VideoPlayerModal_shared";
import type { VideoFilterValue } from "./constants";
import { countByType, formatViews } from "./utils";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { FiAlertCircle, FiRefreshCw } from "react-icons/fi";

//  если user не передан то берется текущий  user
export const VideosSection_shared = ({ user }: { user?: User }) => {
  const { user: currentUser } = useAppUserData();

  const isOwner = Boolean(!user);

  const {
    data: videos = [],
    error,
    isLoading,
    refetch,
  } = useGetUserVideos(user?.id ?? currentUser.id);

  const updateVideo = useUpdateUserVideo();
  const { openModal } = useModal();

  const [filter, setFilter] = useState<VideoFilterValue>("ALL");
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoResponse | null>(
    null,
  );

  const counts = useMemo(() => countByType(videos), [videos]);

  const activeFilter: VideoFilterValue =
    filter === "ALL" || counts[filter] ? filter : "ALL";

  const visibleVideos = useMemo(() => {
    const sorted = [...videos]
      .filter((v) => isOwner || v.isVisible !== false)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    return activeFilter === "ALL"
      ? sorted
      : sorted.filter((v) => v.videoType === activeFilter);
  }, [videos, activeFilter, isOwner]);

  const totalViews = videos.reduce((sum, v) => sum + (v.viewsCount || 0), 0);
  const totalLikes = videos.reduce((sum, v) => sum + (v.likesCount || 0), 0);

  const openAdd = () => {
    openModal("youTubeVideoAddModal", { editingVideo: null });
  };

  const openEdit = (video: YouTubeVideoResponse) => {
    openModal("youTubeVideoAddModal", { editingVideo: video });
  };

  const handleToggleVisibility = async (video: YouTubeVideoResponse) => {
    const nextVisible = !(video.isVisible ?? true);
    try {
      await updateVideo.mutateAsync({
        id: video.id,
        data: { isVisible: nextVisible },
      });
      toast.success(
        nextVisible ? "Видео показано в профиле" : "Видео скрыто из профиля",
      );
    } catch {
      // ошибка показана тостом внутри хука
    }
  };

  const openDeleteModal = (videoId: string) => {
    openModal("youTubeVideoDeleteModal", {
      videoId,
    });
  };

  const headerAction = isOwner ? (
    <PrimaryButton
      type="button"
      variant="primary"
      onClick={openAdd}
      className="!py-1.5 !px-3 text-xs sm:text-sm"
    >
      <FaPlus className="w-3 h-3" />
      Добавить видео
    </PrimaryButton>
  ) : null;

  return (
    <div id="user-videos">
      <ProfileSection
        title="Видеопортфолио"
        subtitle="Mock-интервью, разборы задач, доклады и демонстрации проектов"
        icon={FaVideo}
        headerAction={headerAction}
      >
        {" "}
        {isLoading ? (
          <SkeletonFactory type="account.videos" />
        ) : error ? (
          <div className="border border-dashed border-gray-800 bg-gray-900/30 rounded-xl  w-full flex flex-col items-center justify-center gap-4 p-8 text-center">
            {/* Иконка */}
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
              <FiAlertCircle className="w-6 h-6 text-red-400" />
            </div>

            {/* Текст */}
            <div className="space-y-1">
              <p className="text-base font-medium text-white">
                Не удалось загрузить данные
              </p>
              <p className="text-sm text-gray-400">
                Проверьте подключение и попробуйте снова
              </p>
            </div>

            {/* Кнопка */}
            <button
              onClick={() => refetch()}
              className="px-5 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 text-sm font-medium rounded-lg transition flex items-center gap-2"
            >
              <FiRefreshCw className="w-4 h-4" />
              Повторить
            </button>
          </div>
        ) : videos.length === 0 ? (
          <ProfileEmptyState
            icon={FaVideo}
            title="Видео пока не добавлены"
            subtitle={
              isOwner
                ? "Добавьте mock-интервью, разборы задач или выступления: так командам проще оценить ваши навыки"
                : "Пользователь ещё не добавил видео"
            }
          />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 tabular-nums">
              <span>{videos.length} видео</span>
              <span className="flex items-center gap-1.5">
                <FaEye className="w-3 h-3 text-gray-500" />
                {formatViews(totalViews)}
              </span>
              <span className="flex items-center gap-1.5">
                <FaThumbsUp className="w-3 h-3 text-gray-500" />
                {formatViews(totalLikes)}
              </span>
            </div>

            <VideoFilters_shared
              total={videos.length}
              counts={counts}
              active={activeFilter}
              onChange={setFilter}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleVideos.map((video) => (
                <VideoCard_shared
                  key={video.id}
                  onOpen={setActiveVideo}
                  video={video}
                  isOwner={isOwner}
                  onEdit={isOwner ? openEdit : undefined}
                  onDelete={
                    isOwner ? () => openDeleteModal(video.id) : undefined
                  }
                  onToggleVisibility={
                    isOwner ? handleToggleVisibility : undefined
                  }
                />
              ))}
            </div>
          </div>
        )}
      </ProfileSection>

      {activeVideo && (
        <VideoPlayerModal_shared
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  );
};

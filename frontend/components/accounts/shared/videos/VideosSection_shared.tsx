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
import { ProfileErrorState } from "../layout/ProfileErrorState";


//  если user не передан то берется текущий  user 
export const VideosSection_shared = ({ user }: { user?: User }) => {
  const { user: currentUser } = useAppUserData();

  const isOwner = Boolean(!user);

  const {
    data: videos = [],
    error,
    isLoading,
  } = useGetUserVideos(user?.id ?? currentUser.id);

  const deleteVideo = useDeleteUserVideo();
  const updateVideo = useUpdateUserVideo();
  const { openModal } = useModal();

  const [filter, setFilter] = useState<VideoFilterValue>("ALL");
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoResponse | null>(
    null,
  );
  const [pendingDelete, setPendingDelete] =
    useState<YouTubeVideoResponse | null>(null);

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

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await deleteVideo.mutateAsync(pendingDelete.id);
      setPendingDelete(null);
    } catch {
      // ошибка показана тостом внутри хука
    }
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
                  onDelete={isOwner ? setPendingDelete : undefined}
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

      {pendingDelete && (
        <ModalWrapper
          title="Удалить видео?"
          desc={`«${pendingDelete.title}» исчезнет из вашего профиля. Само видео на YouTube останется на месте.`}
          onClose={() => !deleteVideo.isPending && setPendingDelete(null)}
        >
          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
            <PrimaryButton
              type="button"
              variant="gray_800"
              className="w-full sm:flex-1"
              onClick={() => setPendingDelete(null)}
              disabled={deleteVideo.isPending}
            >
              Отмена
            </PrimaryButton>
            <PrimaryButton
              type="button"
              variant="danger"
              className="w-full sm:flex-1"
              onClick={confirmDelete}
              disabled={deleteVideo.isPending}
              loading={deleteVideo.isPending}
            >
              Удалить
            </PrimaryButton>
          </div>
        </ModalWrapper>
      )}
    </div>
  );
};

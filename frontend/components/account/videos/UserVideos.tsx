"use client";

import { useMemo, useState } from "react";
import { FaEye, FaPlus, FaThumbsUp, FaVideo } from "react-icons/fa6";
import type { VideoFilterValue } from "./constants";

import { VideoCard } from "./VideoCard";
import { VideoFilters } from "./VideoFilters";

import { VideoPlayerModal } from "./VideoPlayerModal";
import { countByType, formatViews, parseTags } from "./utils";
import { YouTubeVideoResponse } from "@/api/youTube_api/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  useAddUserVideo,
  useDeleteUserVideo,
  useGetUserVideos,
  useUpdateUserVideo,
} from "@/api/youTube_api/youTube.hooks";
import { VideoFormModal, VideoFormValues } from "./AddVideoModal";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

const EMPTY_VIDEOS: YouTubeVideoResponse[] = [];

export const UserVideos = () => {
  const { user } = useAppUserData();

  const { data, isLoading } = useGetUserVideos(user.id);
  const videos = data ?? EMPTY_VIDEOS;

  const isOwner = !!user && data?.[0]?.userId === user.id;

  const addVideo = useAddUserVideo();
  const updateVideo = useUpdateUserVideo();
  const deleteVideo = useDeleteUserVideo();

  const [filter, setFilter] = useState<VideoFilterValue>("ALL");
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoResponse | null>(
    null,
  );
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<YouTubeVideoResponse | null>(
    null,
  );
  const [pendingDelete, setPendingDelete] =
    useState<YouTubeVideoResponse | null>(null);

  const counts = useMemo(() => countByType(videos), [videos]);

  const activeFilter: VideoFilterValue =
    filter === "ALL" || counts[filter] ? filter : "ALL";

  const visibleVideos = useMemo(() => {
    const sorted = [...videos].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return activeFilter === "ALL"
      ? sorted
      : sorted.filter((v) => v.videoType === activeFilter);
  }, [videos, activeFilter]);

  const totalViews = videos.reduce((sum, v) => sum + v.viewsCount, 0);
  const totalLikes = videos.reduce((sum, v) => sum + v.likesCount, 0);

  const openAdd = () => {
    setEditingVideo(null);
    setIsFormOpen(true);
  };

  const openEdit = (video: YouTubeVideoResponse) => {
    setEditingVideo(video);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingVideo(null);
  };
  console.log(isFormOpen);
  console.log(isOwner);
  const handleSubmit = async (values: VideoFormValues) => {
    if (editingVideo) {
      await updateVideo.mutateAsync({
        id: editingVideo.id,
        data: {
          title: values.title.trim(),
          description: values.description?.trim() ?? "",
          videoType: values.videoType,
          tags: parseTags(values.tags),
          isVisible: values.isVisible,
        },
      });
    } else {
      await addVideo.mutateAsync({
        url: values.url,
        title: values.title.trim(),
        description: values.description?.trim() ?? "",
        videoType: values.videoType,
        tags: parseTags(values.tags),
      });
      setFilter("ALL"); // чтобы новое видео сразу было видно
    }
    closeForm(); // только при успехе, иначе введённое пропадёт
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    await deleteVideo.mutateAsync(pendingDelete.id);
    setPendingDelete(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={openAdd}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition"
      >
        <FaPlus className="w-3 h-3" />
        Добавить видео
      </button>
      {videos.length === 0 ? (
        <div className="flex flex-col items-center text-center gap-3 py-10 px-4 rounded-xl border border-dashed border-gray-700/60 bg-gray-800/20">
          <div className="w-12 h-12 rounded-full bg-gray-800/70 flex items-center justify-center">
            <FaVideo className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-300">
              Видео пока не добавлены
            </p>
            <p className="text-xs text-gray-500 mt-1 max-w-xs">
              {isOwner
                ? "Добавьте mock-интервью, разборы задач или выступления: так вас проще оценить"
                : "Пользователь ещё не добавил видео"}
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>{videos.length} видео</span>
              <span className="flex items-center gap-1">
                <FaEye className="w-3 h-3" />
                {formatViews(totalViews)}
              </span>
              <span className="flex items-center gap-1">
                <FaThumbsUp className="w-3 h-3" />
                {formatViews(totalLikes)}
              </span>
            </div>
          </div>

          <VideoFilters
            total={videos.length}
            counts={counts}
            active={activeFilter}
            onChange={setFilter}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onOpen={setActiveVideo}
                isOwner={isOwner}
                onEdit={openEdit}
                onDelete={setPendingDelete}
              />
            ))}
          </div>
        </>
      )}

      {activeVideo && (
        <VideoPlayerModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}

      
      {isOwner && isFormOpen || videos.length==0 && (
        <VideoFormModal
          key={editingVideo?.id ?? "new"}
          video={editingVideo}
          onClose={closeForm}
          onSubmit={handleSubmit}
          isSaving={addVideo.isPending || updateVideo.isPending}
        />
      )}

      {pendingDelete && (
        <ModalWrapper
          title="Удалить видео?"
          desc={`«${pendingDelete.title}» исчезнет из вашего профиля. Само видео на YouTube останется на месте`}
          onClose={() => !deleteVideo.isPending && setPendingDelete(null)}
        >
          <div className="flex gap-3 pt-2">
            <PrimaryButton
              type="button"
              variant="gray_800"
              className="flex-1"
              onClick={() => setPendingDelete(null)}
              disabled={deleteVideo.isPending}
            >
              Отмена
            </PrimaryButton>
            <PrimaryButton
              type="button"
              variant="danger"
              className="flex-1"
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

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import { FaCheck, FaYoutube } from "react-icons/fa6";
import ModalWrapper from "@/components/modals/ModalWrapper";

import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { YouTubeVideoResponse } from "@/api/youTube/types";
import {
  extractYoutubeId,
  getThumbnailUrl,
  parseTags,
} from "../accounts/shared/videos/utils";
import { VIDEO_TYPE_OPTIONS } from "../accounts/shared/videos/constants";
import {
  useAddUserVideo,
  useUpdateUserVideo,
} from "@/api/youTube/youTube.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import {
  videoFormSchema,
  VideoFormValues,
} from "@/schemas/youTubevideoFormSchema";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";

import { PrimaryTextarea } from "../ui/inputs/PrimaryTextarea";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";

const toDefaultValues = (
  video?: YouTubeVideoResponse | null,
): VideoFormValues =>
  video
    ? {
        url: `https://www.youtube.com/watch?v=${video.youtubeId}`,
        title: video.title,
        description: video.description ?? "",
        videoType: video.videoType,
        tags: video.tags.join(", "),
        isVisible: video.isVisible ?? true,
      }
    : {
        url: "",
        title: "",
        description: "",
        videoType: "OTHER",
        tags: "",
        isVisible: true,
      };

type Props = ModalPropsMap["youTubeVideoAddModal"] & { onClose: () => void };

export const YouTubeVideoAddModal = ({ onClose, editingVideo }: Props) => {
  const addVideo = useAddUserVideo();
  const updateVideo = useUpdateUserVideo();

  const isSaving = addVideo.isPending || updateVideo.isPending;
  const [failedThumbUrl, setFailedThumbUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm<VideoFormValues>({
    resolver: zodResolver(videoFormSchema),
    mode: "onChange",
    defaultValues: toDefaultValues(editingVideo),
  });

  const onSubmit = async (values: VideoFormValues) => {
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
    }
    reset();
    onClose();
  };

  const youtubeId = extractYoutubeId(watch("url") ?? "");
  const editingThumbUrl = editingVideo
    ? (editingVideo.thumbnail || getThumbnailUrl(editingVideo.youtubeId)).trim()
    : "";
  const previewThumbUrl = youtubeId ? getThumbnailUrl(youtubeId).trim() : "";

  return (
    <ModalWrapper
      title={editingVideo ? "Редактировать видео" : "Добавить видео"}
      desc={
        editingVideo
          ? "Измените описание, тип или видимость"
          : "Вставьте ссылку на видео с YouTube"
      }
      icon={FaYoutube}
      tone="danger"
      size="lg"
      disableClose={isSaving}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {editingVideo ? (
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-800/40 border border-gray-700/50">
            {editingThumbUrl && failedThumbUrl !== editingThumbUrl ? (
              <Image
                width={120}
                height={68}
                unoptimized
                loading="lazy"
                decoding="async"
                src={editingThumbUrl}
                alt={editingVideo.title}
                onError={() => setFailedThumbUrl(editingThumbUrl)}
                className="w-24 aspect-video object-cover rounded-lg shrink-0"
              />
            ) : (
              <div className="w-24 aspect-video rounded-lg shrink-0 bg-gray-800 border border-gray-700/50 flex items-center justify-center text-rose-400">
                <FaYoutube className="w-6 h-6" />
              </div>
            )}
            <div className="min-w-0 text-xs text-gray-400">
              <p>Ссылку на видео изменить нельзя</p>
              <a
                href={`https://www.youtube.com/watch?v=${youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition inline-block mt-0.5"
              >
                Открыть на YouTube
              </a>
            </div>
          </div>
        ) : (
          <>
            <PrimaryInput
              label="Ссылка на YouTube *"
              placeholder="https://www.youtube.com/watch?v=..."
              disabled={isSaving}
              error={errors.url?.message}
              {...register("url")}
            />
            {previewThumbUrl && failedThumbUrl !== previewThumbUrl && (
              <Image
                width={480}
                height={270}
                unoptimized
                loading="lazy"
                decoding="async"
                src={previewThumbUrl}
                alt="Превью видео"
                onError={() => setFailedThumbUrl(previewThumbUrl)}
                className="w-full max-h-48 object-cover rounded-xl border border-gray-700/50"
              />
            )}
          </>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-start">
          <PrimaryInput
            label="Название *"
            placeholder="Mock-интервью на Frontend Middle"
            disabled={isSaving}
            error={errors.title?.message}
            {...register("title")}
          />

          <PrimaryComboBox
            label="Тип видео"
            data={VIDEO_TYPE_OPTIONS}
            value={{ videoType: watch("videoType") }}
            onChange={(partial) => {
              setValue(
                "videoType",
                partial.videoType as VideoFormValues["videoType"],
                {
                  shouldValidate: true,
                  shouldDirty: true,
                },
              );
            }}
            fieldName="videoType"
            placeholder="Выберите тип"
            disabled={isSaving}
          />
        </div>

        <PrimaryTextarea
          label="Описание"
          rows={3}
          disabled={isSaving}
          error={errors.description?.message}
          placeholder="О чём это видео"
          {...register("description")}
        />

        <PrimaryInput
          label="Теги"
          placeholder="react, typescript, interview"
          disabled={isSaving}
          error={errors.tags?.message}
          {...register("tags")}
        />

        {editingVideo && (
          <label className="flex items-start gap-3 cursor-pointer p-3 rounded-xl bg-gray-800/30 border border-gray-700/40">
            <input
              type="checkbox"
              {...register("isVisible")}
              disabled={isSaving}
              className="mt-0.5 h-4 w-4 rounded border-gray-600 bg-gray-800 accent-blue-500 shrink-0"
            />
            <span>
              <span className="block text-sm text-gray-200">
                Показывать в профиле
              </span>
              <span className="block text-xs text-gray-500">
                Скрытое видео видите только вы
              </span>
            </span>
          </label>
        )}

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={onClose}
            disabled={isSaving}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton
            type="submit"
            variant="primary"
            fullWidth
            disabled={isSaving || (!!editingVideo && !isDirty)}
            loading={isSaving}
          >
            <FaCheck className="w-4 h-4 shrink-0" />
            <span>{editingVideo ? "Сохранить" : "Добавить"}</span>
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default YouTubeVideoAddModal;

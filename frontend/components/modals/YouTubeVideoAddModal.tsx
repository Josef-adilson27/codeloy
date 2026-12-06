import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FaCheck } from "react-icons/fa6";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { YouTubeVideoResponse } from "@/api/youTube_api/types";
import {
  extractYoutubeId,
  getThumbnailUrl,
  parseTags,
} from "../accounts/shared/videos/utils";
import {
  VIDEO_TYPE_LABELS,
  VIDEO_TYPES,
} from "../accounts/shared/videos/constants";
import Image from "next/image";
import {
  useAddUserVideo,
  useDeleteUserVideo,
  useUpdateUserVideo,
} from "@/api/youTube_api/youTube.hooks";
import { ModalPropsMap, useModal } from "@/contexts/ModalContext";

const videoFormSchema = z.object({
  url: z
    .string()
    .min(1, "Вставьте ссылку на видео")
    .refine(
      (v) => !!extractYoutubeId(v),
      "Не удалось распознать ссылку YouTube",
    ),
  title: z
    .string()
    .min(1, "Название обязательно")
    .max(120, "Не более 120 символов"),
  description: z
    .string()
    .max(500, "Не более 500 символов")
    .optional()
    .or(z.literal("")),
  videoType: z.enum(VIDEO_TYPES),
  tags: z.string().optional().or(z.literal("")),
  isVisible: z.boolean(),
});

export type VideoFormValues = z.infer<typeof videoFormSchema>;

const toDefaultValues = (
  video?: YouTubeVideoResponse | null,
): VideoFormValues =>
  video
    ? {
        // В режиме редактирования поле ссылки не показывается,
        // но значение нужно, чтобы форма проходила валидацию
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
  const { closeModal } = useModal();
  const addVideo = useAddUserVideo();
  const updateVideo = useUpdateUserVideo();

  const isSaving = addVideo.isPending || updateVideo.isPending;

  const {
    register,
    handleSubmit,
    watch,
    reset,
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
    closeModal("youTubeVideoAddModal");
  };

  const youtubeId = extractYoutubeId(watch("url") ?? "");

  return (
    <ModalWrapper
      title={editingVideo ? "Редактировать видео" : "Добавить видео"}
      desc={
        editingVideo
          ? "Измените описание, тип или видимость"
          : "Вставьте ссылку на видео с YouTube"
      }
      onClose={isSaving ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {editingVideo ? (
          <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-800/40 border border-gray-700/50">
            <Image
              width={100}
              height={100}
              src={
                editingVideo.thumbnail ||
                getThumbnailUrl(editingVideo.youtubeId)
              }
              alt=""
              className="w-24 aspect-video object-cover rounded"
            />
            <div className="min-w-0 text-xs text-gray-500">
              <p>Ссылку на видео изменить нельзя</p>
              <a
                href={`https://www.youtube.com/watch?v=${youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition"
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
              error={errors.url?.message}
              {...register("url")}
            />
            {youtubeId && (
              <Image
                width={100}
                height={100}
                src={getThumbnailUrl(youtubeId)}
                alt="Превью видео"
                className="w-full max-h-44 object-cover rounded-lg border border-gray-700/50"
              />
            )}
          </>
        )}

        <PrimaryInput
          label="Название *"
          placeholder="Mock-интервью на Frontend Middle"
          error={errors.title?.message}
          {...register("title")}
        />

        <div>
          <label
            htmlFor="video-type"
            className="block text-sm font-medium text-gray-300 mb-1.5"
          >
            Тип видео
          </label>
          <select
            id="video-type"
            {...register("videoType")}
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            {VIDEO_TYPES.map((type) => (
              <option key={type} value={type}>
                {VIDEO_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="video-description"
            className="block text-sm font-medium text-gray-300 mb-1.5"
          >
            Описание
          </label>
          <textarea
            id="video-description"
            rows={3}
            placeholder="О чём это видео"
            {...register("description")}
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-400">
              {errors.description.message}
            </p>
          )}
        </div>

        <div>
          <PrimaryInput
            label="Теги"
            placeholder="react, typescript, interview"
            {...register("tags")}
          />
          <p className="mt-1 text-xs text-gray-500">
            Через запятую, не более 5
          </p>
        </div>

        {editingVideo && (
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register("isVisible")}
              className="mt-0.5 h-4 w-4 rounded border-gray-600 bg-gray-800 accent-blue-500"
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

        <div className="flex gap-3 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            className="flex-1"
            onClick={onClose}
            disabled={isSaving}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton
            type="submit"
            variant="primary"
            className="flex-1"
            // При редактировании без изменений запрос отправлять незачем
            disabled={isSaving || (!!editingVideo && !isDirty)}
            loading={isSaving}
          >
            <FaCheck className="w-4 h-4" />
            {editingVideo ? "Сохранить" : "Добавить"}
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default YouTubeVideoAddModal;

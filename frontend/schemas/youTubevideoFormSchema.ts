import { VIDEO_TYPES } from "@/components/accounts/shared/videos/constants";
import { extractYoutubeId } from "@/components/accounts/shared/videos/utils";
import { z } from "zod";

export const videoFormSchema = z.object({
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

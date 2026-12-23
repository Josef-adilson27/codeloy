

import { PersonalProjectResponse } from "@/api/personalProjects/types";
import { z } from "zod";

export const NAME_MAX = 120;
export const DESCRIPTION_MAX = 500;
export const MARKDOWN_MAX = 50000;
export const ADR_MAX = 50000;

const optionalHttpUrl = (message: string) =>
  z
    .string()
    .trim()
    .max(500, "Ссылка не должна превышать 500 символов")
    .refine(
      (value) => {
        if (!value) return true;
        try {
          const parsed = new URL(value);
          return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message },
    )
    .optional();

export const personalProjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Название должно содержать минимум 2 символа")
    .max(NAME_MAX, `Не более ${NAME_MAX} символов`),
  description: z
    .string()
    .trim()
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(DESCRIPTION_MAX, `Не более ${DESCRIPTION_MAX} символов`),
  markdownContent: z
    .string()
    .max(MARKDOWN_MAX, "Markdown-контент не должен превышать 50 000 символов")
    .optional(),
  adrContent: z
    .string()
    .max(ADR_MAX, "ADR не должен превышать 50 000 символов")
    .optional(),
  githubUrl: optionalHttpUrl(
    "Введите корректный GitHub URL (начинается с http:// или https://)",
  ),
  liveUrl: optionalHttpUrl(
    "Введите корректный Live URL (начинается с http:// или https://)",
  ),
});

export type PersonalProjectFormValues = z.infer<typeof personalProjectSchema>;

export const toFormValues = (
  project?: PersonalProjectResponse | null,
): PersonalProjectFormValues => ({
  name: project?.name ?? "",
  description: project?.description ?? "",
  markdownContent: project?.markdownContent ?? "",
  adrContent: project?.adrContent ?? "",
  githubUrl: project?.githubUrl ?? project?.githubLink ?? "",
  liveUrl: project?.liveUrl ?? project?.liveLink ?? "",
});

// schemas/personal-project.schema.ts
import { PersonalProjectResponse } from "@/api/project/types";
import { z } from "zod";

export const DESCRIPTION_MAX = 100;
export const NAME_MAX = 100;

export const personalProjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Название обязательно")
    .max(NAME_MAX, "Не более 100 символов"),

  liveLink: z.url("Неверный URL").trim().or(z.literal("")).optional(),

  githubLink: z.url("Неверный URL").trim().or(z.literal("")).optional(),
  description: z.string().trim().max(DESCRIPTION_MAX, "Не более 100 символов"),
});

export type PersonalProjectFormValues = z.infer<typeof personalProjectSchema>;

export const toFormValues = (
  project?: PersonalProjectResponse | null,
): PersonalProjectFormValues => ({
  name: project?.name ?? "",
  liveLink: project?.liveLink ?? "",
  githubLink: project?.githubLink ?? "",
  description: project?.description ?? "",
});

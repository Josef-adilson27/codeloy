// schemas/personal-project.schema.ts
import { PersonalProjectResponse } from "@/api/project/types";
import { z } from "zod";

const HAS_SCHEME = /^[a-z][a-z\d+.-]*:\/\//i;

// "my-project.com" -> "https://my-project.com"
export const normalizeUrl = (value: string): string => {
  const v = value.trim();
  return !v || HAS_SCHEME.test(v) ? v : `https://${v}`;
};

// Только http(s) и настоящий хост. javascript:, data:, mailto: сюда не проходят
export const parseHttpUrl = (value: string): URL | null => {
  try {
    const url = new URL(value);
    const isHttp = url.protocol === "http:" || url.protocol === "https:";
    return isHttp && url.hostname.includes(".") ? url : null;
  } catch {
    return null;
  }
};

const GITHUB_HOSTS = new Set(["github.com", "www.github.com"]);

export const personalProjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Название обязательно")
    .max(100, "Не более 100 символов"),

  url: z
    .string()
    .trim()
    .min(1, "Ссылка на проект обязательна")
    .transform(normalizeUrl)
    .refine((v) => parseHttpUrl(v) !== null, "Неверный URL"),

  githubUrl: z.url().trim().min(1, "Ссылка на GitHub обязательна"),

  description: z.string().trim().max(500, "Не более 500 символов"),
});

export type PersonalProjectFormValues = z.infer<typeof personalProjectSchema>;

export const DESCRIPTION_MAX = 500;

export const toFormValues = (
  project?: PersonalProjectResponse | null,
): PersonalProjectFormValues => ({
  name: project?.name ?? "",
  url: project?.url ?? "",
  githubUrl: project?.githubUrl ?? "",
  description: project?.description ?? "",
});

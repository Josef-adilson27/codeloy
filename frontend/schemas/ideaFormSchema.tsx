import { z } from "zod";

const isValidOptionalHttpUrl = (value?: string) => {
  if (!value || value.trim() === "") return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

export const ideaFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Минимум 2 символа")
    .max(120, "Максимум 120 символов"),
  description: z
    .string()
    .trim()
    .min(10, "Опишите идею подробнее (минимум 10 символов)")
    .max(5000, "Максимум 5000 символов"),
  category: z.string().optional(),
  githubUrl: z.string().optional().refine(isValidOptionalHttpUrl, {
    message: "Укажите корректный URL (https://...)",
  }),
  liveUrl: z.string().optional().refine(isValidOptionalHttpUrl, {
    message: "Укажите корректный URL (https://...)",
  }),
});

export type IdeaFormValues = z.infer<typeof ideaFormSchema>;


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
    .min(10, "Кратко опишите идею (минимум 10 символов)")
    .max(500, "Максимум 500 символов"),
  markdownContent: z
    .string()
    .max(50000, "Максимум 50 000 символов")
    .optional(),
  category: z.string().optional(),
  githubUrl: z.string().optional().refine(isValidOptionalHttpUrl, {
    message: "Укажите корректный URL (https://...)",
  }),
  liveUrl: z.string().optional().refine(isValidOptionalHttpUrl, {
    message: "Укажите корректный URL (https://...)",
  }),
});

export type IdeaFormValues = z.infer<typeof ideaFormSchema>;


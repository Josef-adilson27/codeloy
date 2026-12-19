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

export const articleFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Заголовок должен содержать минимум 3 символа")
    .max(160, "Максимум 160 символов"),
  description: z
    .string()
    .trim()
    .max(400, "Описание не должно превышать 400 символов")
    .optional(),
  markdownContent: z
    .string()
    .trim()
    .min(20, "Напишите статью подробнее (минимум 20 символов)")
    .max(50000, "Максимум 50 000 символов"),
  category: z.string().optional(),
  coverUrl: z.string().optional().refine(isValidOptionalHttpUrl, {
    message: "Укажите корректный URL изображения (https://...)",
  }),
  isPublished: z.boolean(),
});
export type ArticleFormValues = z.infer<typeof articleFormSchema>;
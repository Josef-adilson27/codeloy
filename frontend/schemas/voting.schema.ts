import { z } from "zod";

export const developerVotingSchema = z.object({
  name: z
    .string()
    .min(3, "Название должно содержать минимум 3 символа")
    .max(100, "Название не должно превышать 100 символов"),
  description: z
    .string()
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(2000, "Описание не должно превышать 2000 символов"),
  techStack: z.string("Добавьте хотя бы одну технологию"),
});

export type DeveloperVotingFormData = z.infer<typeof developerVotingSchema>;

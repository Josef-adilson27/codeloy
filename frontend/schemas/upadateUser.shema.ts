import z, { email } from "zod";

export const profileUpdateSchema = z.object({
  name: z
    .string()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(50, "Имя не длиннее 50 символов")
    .optional(),
  github: z.string("Введите корректный url").nullable().optional(),
  avatar: z.url("Некорректный URL аватара").optional(),

  bio: z
    .string()
    .max(500, "Биография не длиннее 500 символов")
    .nullable()
    .optional(),
  location: z
    .string()
    .max(100, "Название локации не длиннее 100 символов")
    .nullable()
    .optional(),
  experience: z.number().nullable().optional(),
  techStack: z.string("Технологии должны быть строками").optional(),
  level: z.string().optional(),

  myWebSite: z.string("Введите корректный url").nullable().optional(),

  languages: z
    .string()
    .max(100, "Название локации не длиннее 100 символов")
    .nullable()
    .optional(),

  age: z
    .string()
    .max(100, "Название локации не длиннее 100 символов")
    .nullable()
    .optional(),

  specialization: z
    .string()
    .nullable()
    .optional(),
});

// Тип для формы
export type ProfileFormValues = z.infer<typeof profileUpdateSchema>;

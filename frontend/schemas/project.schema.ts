import { z } from "zod";

export const RoleSchema = z.object({
  position: z.string().min(1, "Название позиции обязательно"),
  level: z.enum(["JUNIOR", "MIDDLE", "SENIOR"], {
    message: "Выберите уровень",
  }),
  techStack: z.array(z.string()).min(1, "Выберите хотя бы одну технологию"),
  count: z
    .number()
    .min(1, "Минимум 1 разработчик")
    .max(20, "Максимум 20 разработчиков"),
  requirements: z.string().nullable().optional(),
});

export const CreateProjectSchema = z.object({
  name: z
    .string()
    .min(3, "Название проекта обязательно")
    .max(100, "Название не должно превышать 100 символов"),

  area: z.string({
    message: "Область разработки обязательна",
  }),

  githubUrl: z.url("Введите корректный GitHub URL"),
  techStack: z.string().min(1, "Технологии не могут быть пустыми"),

  description: z
    .string("Описание должно присутствовать")
    .min(10, "Краткое описание должно содержать минимум 10 символов")
    .max(500, "Краткое описание не должно превышать 500 символов"),

  markdownContent: z
    .string()
    .max(50000, "Подробное описание не должно превышать 50 000 символов")
    .optional(),

  adrContent: z
    .string()
    .max(50000, "ADR не должен превышать 50 000 символов")
    .optional(),

  liveUrl: z.string().optional(),
  requiredRoles: z
    .array(RoleSchema)
    .min(1, "Добавьте хотя бы одну роль в проект"),
});



const isValidOptionalHttpUrl = (value?: string | null) => {
  if (value === undefined || value === null) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

export const UpdateRoleSchema = RoleSchema.extend({
  id: z.string().optional(),
  filledCount: z.number().min(0).optional(),
});

export const UpdateProjectSchema = z.object({
  name: z
    .string()
    .refine(
      (val) => {
        const trimmed = val.trim();
        return trimmed.length === 0 || trimmed.length >= 3;
      },
      "Название проекта должно содержать минимум 3 символа",
    )
    .refine(
      (val) => val.trim().length <= 100,
      "Название не должно превышать 100 символов",
    )
    .optional(),
  area: z
    .string()
    .refine(
      (val) => val.trim().length <= 100,
      "Область разработки не должна превышать 100 символов",
    )
    .optional(),
  githubUrl: z
    .string()
    .nullable()
    .optional()
    .refine(isValidOptionalHttpUrl, "Введите корректный GitHub URL")
    .refine(
      (val) => !val || val.trim().length <= 500,
      "Ссылка не должна превышать 500 символов",
    ),
  techStack: z.string().optional(),
  description: z
    .string()
    .refine(
      (val) => {
        const trimmed = val.trim();
        return trimmed.length === 0 || trimmed.length >= 10;
      },
      "Краткое описание должно содержать минимум 10 символов",
    )
    .refine(
      (val) => val.trim().length <= 500,
      "Краткое описание не должно превышать 500 символов",
    )
    .optional(),
  markdownContent: z
    .string()
    .max(50000, "Подробное описание не должно превышать 50 000 символов")
    .optional(),
  adrContent: z
    .string()
    .max(50000, "ADR не должен превышать 50 000 символов")
    .optional(),
  liveUrl: z
    .string()
    .nullable()
    .optional()
    .refine(isValidOptionalHttpUrl, "Введите корректный URL")
    .refine(
      (val) => !val || val.trim().length <= 500,
      "Ссылка не должна превышать 500 символов",
    ),
  requiredRoles: z.array(UpdateRoleSchema).optional(),
});

export type ProjectCreateFormData = z.infer<typeof CreateProjectSchema>;
export type ProjectUpdateFormData = z.infer<typeof UpdateProjectSchema>;
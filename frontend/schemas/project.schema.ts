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
  requirements: z.string().optional(),

});

export const CreateProjectSchema = z.object({
  name: z
    .string()
    .min(3, "Название проекта обязательно")
    .max(100, "Название не должно превышать 100 символов'"),

  area: z.enum(
    [
      "WEB",
      "Mobile",
      "Desktop",
      "SPA",
      "PWA",
      "UI/UX",
      "Backend",
      "DevOps",
      "Cloud",
      "CI/CD",
      "Security",
      "AI",
      "MachineLearning",
      "DataScience",
      "BigData",
      "Analytics",
      "GameDev",
      "QA",
      "Automation",
      "Blockchain",
    ],
    {
      message: "Область разработки обязательна",
    },
  ),
  githubUrl: z.url("Введите корректный GitHub URL"),
  techStack: z.string().min(1, "Технологии не могут быть пустыми"),

  description: z
    .string("Описание должно присутвовать")
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(2000, "Описание не должно превышать 2000 символов'"),

  liveUrl: z.string().optional(),
  requiredRoles: z
    .array(RoleSchema)
    .min(1, "Добавьте хотя бы одну роль в проект"),
});

export const UpdateProjectSchema = z.object({
  name: z
    .string()
    .min(3, "Название проекта обязательно")
    .max(100, "Название не должно превышать 100 символов'")
    .optional(),
  level: z
    .enum(["JUNIOR", "MIDDLE", "SENIOR"], {
      message: "Уровень обязателен",
    })
    .optional(),
  area: z
    .enum(
      [
        "WEB",
        "Mobile",
        "Desktop",
        "SPA",
        "PWA",
        "UI/UX",
        "Backend",
        "DevOps",
        "Cloud",
        "CI/CD",
        "Security",
        "AI",
        "MachineLearning",
        "DataScience",
        "BigData",
        "Analytics",
        "GameDev",
        "QA",
        "Automation",
        "Blockchain",
      ],
      {
        message: "Область разработки обязательна",
      },
    )
    .optional(),
  githubUrl: z.url("Введите корректный GitHub URL").optional(),
  techStack: z.string().min(1, "Технологии не могут быть пустыми").optional(),

  description: z
    .string("Описание должно присутвовать")
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(2000, "Описание не должно превышать 2000 символов'"),
  maxTeamCount: z
    .number("Ведите число")
    .min(1, "Размер команды должен быть минимум 1")
    .max(20, "Максимум 20 участников"),
  liveUrl: z.string().optional(),
});

export type ProjectCreateFormData = z.infer<typeof CreateProjectSchema>;
export type ProjectUpdateFormData = z.infer<typeof UpdateProjectSchema>;

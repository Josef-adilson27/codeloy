// schemas/task.schema.ts
import { z } from "zod";

// ============================================
// ENUM'ы для валидации
// ============================================
const TaskStatusEnum = z.enum([
  "backlog",
  "todo",
  "in_progress",
  "review",
  "completed",
  "overdue",
  "deferred",
]);

const TaskPriorityEnum = z.enum(["low", "medium", "high", "urgent"]);
const TaskAreaEnum = z.enum([
  "Frontend",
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
]);
const TaskTypeEnum = z.enum(["bug", "task", "epic", "research"]);

export const projectTaskCreateSchema = z.object({
  title: z
    .string()
    .min(3, "Название должно содержать минимум 3 символа")
    .max(100, "Название не должно превышать 100 символов"),

  description: z
    .string()
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(1000, "Описание не должно превышать 1000 символов"),


  technologies: z.string().optional(),


  links: z
    .string()
    .optional()
    .transform((val) =>
      val
        ? val
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    ),

  commentsCount: z.number().default(0).optional(),
  attachmentsCount: z.number().default(0).optional(),

  priority: TaskPriorityEnum.default("medium"),

  status: TaskStatusEnum,

  area: TaskAreaEnum,

  type: TaskTypeEnum,

  assignee: z
    .string()
    .optional()
    .transform((val) => (val === "" ? undefined : val)),

  dueDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Неверный формат даты (ГГГГ-ММ-ДД)")
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" ? undefined : val)),

  estimatedHours: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Введите число (например: 2.5)")
    .optional()
    .or(z.literal(""))
    .transform((val) =>
      val === undefined || val === "" ? undefined : parseFloat(val),
    ),
});

// ============================================
// ВЫВОД ТИПА
// ============================================
export type TaskFormData = z.infer<typeof projectTaskCreateSchema>;

// ============================================
// ДЛЯ ОБНОВЛЕНИЯ ЗАДАЧИ (все поля опциональны)
// ============================================
export const projectTaskUpdateSchema = projectTaskCreateSchema.partial();
export type TaskUpdateFormData = z.infer<typeof projectTaskUpdateSchema>;

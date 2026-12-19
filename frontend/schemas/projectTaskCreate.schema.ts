import {
  TaskArea,
  TaskDifficulty,
  TaskPriority,
  TaskStatus,
} from "@/api/taskboard/types";
import { z } from "zod";

const TaskStatusEnum = z.enum([
  "BACKLOG",
  "TODO",
  "IN_PROGRESS",
  "REVIEW",
  "COMPLETED",
  "OVERDUE",
  "DEFERRED",
]) satisfies z.ZodType<TaskStatus>;

const TaskPriorityEnum = z.enum([
  "LOW",
  "MEDIUM",
  "HIGH",
  "URGENT",
]) satisfies z.ZodType<TaskPriority>;

const TaskDifficultyEnum = z.enum([
  "EASY",
  "MEDIUM",
  "HIGH",
  "EXPERT",
]) satisfies z.ZodType<TaskDifficulty>;

const TaskAreaEnum = z.enum([
  "ALL",
  "FRONTEND",
  "BACKEND",
  "FULLSTACK",
  "MOBILE",
  "UI_UX",
  "ARCHITECTURE",
  "DATABASES",
  "DEVOPS",
  "QA",
  "SECURITY",
  "AI",
  "ANALYTICS",
]) satisfies z.ZodType<TaskArea>;



export const projectTaskCreateSchema = z.object({
  title: z
    .string()
    .min(3, "Название должно содержать минимум 3 символа")
    .max(100, "Название не должно превышать 100 символов"),

  description: z
    .string()
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(500, "Описание не должно превышать 500 символов"),

  priority: TaskPriorityEnum,

  difficulty: TaskDifficultyEnum,

  status: TaskStatusEnum,

  area: TaskAreaEnum,


  assigneeId: z.string().nullable().optional(),

  dueDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Неверный формат даты (ГГГГ-ММ-ДД)")
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" ? undefined : val))
    .optional(),
});

export type TaskFormDataValues = z.infer<typeof projectTaskCreateSchema>;

export const projectTaskEditSchema = projectTaskCreateSchema.partial();

export type TaskEditFormData = z.infer<typeof projectTaskEditSchema>;

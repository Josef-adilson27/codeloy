import {
  TaskArea,
  TaskPriority,
  TaskStatus,
  TaskType,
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

const TaskAreaEnum = z.enum([
  "FRONTEND",
  "BACKEND",
  "DEVOPS",
  "QA",
  "SECURITY",
  "MOBILE",
  "AI",
  "ANALYTICS",
]) satisfies z.ZodType<TaskArea>;

const TaskTypeEnum = z.enum([
  "BUG",
  "TASK",
  "EPIC",
  "RESEARCH",
]) satisfies z.ZodType<TaskType>;

export const projectTaskCreateSchema = z.object({
  title: z
    .string()
    .min(3, "Название должно содержать минимум 3 символа")
    .max(100, "Название не должно превышать 100 символов"),

  description: z
    .string()
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(1000, "Описание не должно превышать 1000 символов"),

  priority: TaskPriorityEnum,

  status: TaskStatusEnum,

  area: TaskAreaEnum,

  type: TaskTypeEnum,

assigneeId: z.string().nullable().optional(),

  dueDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Неверный формат даты (ГГГГ-ММ-ДД)")
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" ? undefined : val))
    .optional(),
});

export type TaskFormData = z.infer<typeof projectTaskCreateSchema>;

export const projectTaskEditSchema = projectTaskCreateSchema.partial();

export type TaskEditFormData = z.infer<typeof projectTaskEditSchema>;
import type {UserLevel, UserRole } from "@/api/auth/types";
import { ProjectStatus } from "@/api/project/types";

export const ROLE_OPTIONS: ReadonlyArray<{ value: UserRole; label: string }> = [
  { value: "DEVELOPER", label: "Разработчик" },
  { value: "TEAMLEAD", label: "Тимлид" },
  { value: "MENTOR", label: "Ментор" },
  { value: "ADMIN", label: "Администратор" },
];

export const PROJECT_STATUS_OPTIONS: ReadonlyArray<{
  value: ProjectStatus | "ARCHIVED";
  label: string;
}> = [
  { value: "ACTIVE", label: "Активен" },
  { value: "PAUSED", label: "На паузе" },
  { value: "COMPLETED", label: "Завершён" },
  { value: "ARCHIVED", label: "Архивирован" },
];

export const VACANCY_LEVEL_OPTIONS: ReadonlyArray<{
  value: UserLevel | "LEAD" | "ARCHTECT";
  label: string;
}> = [
  { value: "JUNIOR", label: "Junior" },
  { value: "MIDDLE", label: "Middle" },
  { value: "SENIOR", label: "Senior" },
  { value: "LEAD", label: "Lead" },
  { value: "ARCHTECT", label: "Architect" },
];

export const TECH_STACK_PRESETS: readonly string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Python",
  "Django",
  "Go",
  "PostgreSQL",
  "Docker",
];

export const getRoleLabel = (role: string): string => {
  switch (role) {
    case "DEVELOPER":
      return "Разработчик";
    case "TEAMLEAD":
      return "Тимлид";
    case "MENTOR":
      return "Ментор";
    case "ADMIN":
      return "Администратор";
    default:
      return role;
  }
};

export const getRoleToneClass = (role: string): string => {
  switch (role) {
    case "DEVELOPER":
      return "text-sky-400";
    case "TEAMLEAD":
      return "text-indigo-400";
    case "MENTOR":
      return "text-amber-400";
    case "ADMIN":
      return "text-rose-400";
    default:
      return "text-slate-400";
  }
};

export const getUserStatusMeta = (
  status: "ACTIVE" | "INACTIVE" | "BLOCKED",
): { label: string; textClass: string } => {
  switch (status) {
    case "BLOCKED":
      return { label: "Заблокирован", textClass: "text-rose-400" };
    case "INACTIVE":
      return { label: "Занят", textClass: "text-amber-400" };
    default:
      return { label: "Активен", textClass: "text-emerald-400" };
  }
};

export const getProjectStatusMeta = (
  status: string,
): { label: string; textClass: string } => {
  switch (status) {
    case "ACTIVE":
      return { label: "Активен", textClass: "text-emerald-400" };
    case "COMPLETED":
      return { label: "Завершён", textClass: "text-sky-400" };
    case "PAUSED":
      return { label: "На паузе", textClass: "text-amber-400" };
    case "ARCHIVED":
      return { label: "Архивирован", textClass: "text-slate-400" };
    default:
      return { label: status, textClass: "text-slate-400" };
  }
};

export const getLevelLabel = (level: string): string => {
  switch (level) {
    case "JUNIOR":
      return "Junior";
    case "MIDDLE":
      return "Middle";
    case "SENIOR":
      return "Senior";
    case "LEAD":
      return "Lead";
    case "ARCHTECT":
    case "ARCHITECT":
      return "Architect";
    default:
      return level;
  }
};

export const formatShortDate = (value: string | Date | null | undefined): string => {
  if (!value) return "—";
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const getSafeExternalUrl = (
  url: string | null | undefined,
): string | null => {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
};

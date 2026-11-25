import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  TeamleadProjectsDetails,
  User,
} from "@/api/auth/types";
import { parseHttpUrl } from "@/schemas/personal-project.schema";

export type RoleProjectsPayload =
  | { role: "DEVELOPER"; projects: DeveloperProjectsDetails[] }
  | { role: "TEAMLEAD"; projects: TeamleadProjectsDetails[] }
  | { role: "MENTOR"; projects: MentorProjectsDetails[] }
  | { role: "ADMIN"; projects: [] };

export const extractRoleProjectsPayload = (user: User): RoleProjectsPayload => {
  switch (user.role) {
    case "DEVELOPER":
      return {
        role: "DEVELOPER",
        projects: user.developerProjectsDetails ?? [],
      };
    case "TEAMLEAD":
      return {
        role: "TEAMLEAD",
        projects: user.teamleadProjectsDetails ?? [],
      };
    case "MENTOR":
      return {
        role: "MENTOR",
        projects: user.mentorProjectsDetails ?? [],
      };
    default:
      return { role: "ADMIN", projects: [] };
  }
};

export const safeHttpHref = (url?: string | null): string | undefined => {
  if (!url || typeof url !== "string") return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  const normalized = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return parseHttpUrl(normalized)?.href;
};

export const normalizeStringList = (
  value?: string | string[] | null,
): string[] => {
  if (Array.isArray(value)) return value.map((v) => v.trim()).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

export const formatRuDate = (value?: Date | string | null): string | null => {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const STATUS_META: Record<
  string,
  { label: string; className: string }
> = {
  ACTIVE: {
    label: "В работе",
    className: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  },
  COMPLETED: {
    label: "Завершён",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  PAUSED: {
    label: "На паузе",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
  LEFT: {
    label: "Покинут",
    className: "bg-gray-700/40 text-gray-300 border-gray-600/50",
  },
};

export const DEVELOPER_USER_STATUS_META: Record<
  DeveloperProjectsDetails["developer_UserStatus"],
  { label: string; className: string }
> = {
  ACTIVE: {
    label: "Участвует",
    className: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  },
  COMPLETED: {
    label: "Завершил",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  LEFT: {
    label: "Вышел из проекта",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
  KICKED_OUT: {
    label: "Исключён",
    className: "bg-red-500/15 text-red-400 border-red-500/30",
  },
};

export const getDeveloperAverageScore = (
  d: DeveloperProjectsDetails,
): number | null => {
  if (d.developer_ProjectStatus !== "COMPLETED") return null;
  const scores = [
    d.developer_Technical,
    d.developer_Motivation,
    d.developer_Learning,
    d.developer_Independence,
    d.developer_Responsibility,
    d.developer_Teamwork,
    d.developer_CodeQualityScore,
    d.developer_ProblemSolving,
    d.developer_Communication,
  ].filter((n) => typeof n === "number" && Number.isFinite(n) && n > 0);
  if (scores.length === 0) return null;
  return scores.reduce((acc, v) => acc + v, 0) / scores.length;
};

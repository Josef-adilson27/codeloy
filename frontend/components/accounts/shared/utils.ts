import {
  DeveloperProjectsDetails,
  Education,
  TeamleadProjectsDetails,
} from "@/api/auth/types";
import { parseHttpUrl } from "@/schemas/personal-project.schema";
import { EducationFormValues } from "@/schemas/education.schema";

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

export const formatListDisplay = (value?: string | string[] | null): string =>
  normalizeStringList(value).join(", ");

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

export const getInitials = (name?: string | null, email?: string | null): string =>
  (name || email || "U")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

export const getCompletedProjectHref = (
  projectId: string | number,
  isOwn: boolean,
): string =>
  isOwn
    ? `/profile/account/completed_project/${projectId}`
    : `/profile/search/user/completed_project/${projectId}`;

export const EMPTY_EDUCATION: EducationFormValues = {
  institution: "",
  specialization: "",
  degree: "",
  fieldOfStudy: "",
  startDate: "",
  endDate: "",
  grade: "",
  description: "",
  graduated: false,
  isCurrent: false,
};

export const toEducationValues = (edu: unknown): EducationFormValues => {
  if (!edu || typeof edu !== "object") return EMPTY_EDUCATION;
  const e = edu as Partial<Education & EducationFormValues>;
  return {
    institution: e.institution ?? "",
    specialization: e.specialization ?? "",
    degree: e.degree ?? "",
    fieldOfStudy: e.fieldOfStudy ?? "",
    startDate: e.startDate ? String(e.startDate).split("T")[0] : "",
    endDate: e.endDate ? String(e.endDate).split("T")[0] : "",
    grade: e.grade ?? "",
    description: e.description ?? "",
    graduated: Boolean(e.graduated),
    isCurrent: Boolean(e.isCurrent),
  };
};

export const hasEducationData = (edu: unknown): boolean => {
  const values = toEducationValues(edu);
  return Boolean(
    values.institution ||
      values.specialization ||
      values.degree ||
      values.fieldOfStudy,
  );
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

const normalizeScore = (
  value: number | null | undefined,
  maxScale = 10,
): number | null => {
  if (typeof value !== "number" || Number.isNaN(value) || value <= 0) {
    return null;
  }
  if (maxScale === 5 && value <= 5) {
    return value * 2;
  }
  return Math.min(value, 10);
};

export const getTeamleadAverageScore = (
  item: TeamleadProjectsDetails,
): number | null => {
  const mentorScore = normalizeScore(item.teamlead_ProjectMentorMark, 10);
  const teamScore = normalizeScore(item.teamlead_ProjectTeamMark, 10);

  const scores = [mentorScore, teamScore].filter(
    (score): score is number => score !== null,
  );

  if (scores.length === 0) return null;

  const sum = scores.reduce((acc, score) => acc + score, 0);
  return Number((sum / scores.length).toFixed(2));
};

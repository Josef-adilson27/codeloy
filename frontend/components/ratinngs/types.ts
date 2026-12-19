import type { UserRole } from "@/api/auth/types";
import type { UserSortOrder } from "@/api/user/types";

export type RatingsTabRole = Extract<UserRole, "DEVELOPER" | "TEAMLEAD" | "MENTOR">;

export type DeveloperSpecialtyRole =
  | "ALL"
  | "FRONTEND"
  | "BACKEND"
  | "FULLSTACK"
  | "MOBILE"
  | "DEVOPS"
  | "QA"
  | "DESIGN"
  | "DATA";

export type DeveloperLevelFilter =
  | "ALL"
  | "JUNIOR"
  | "MIDDLE"
  | "SENIOR"
  | "LEAD"
  | "ARCHTECT";

export type RatingsSortBy = "rating" | "projects" | "experience";
export type RatingsSortOrder = UserSortOrder;
export type RatingsMinExperience = "0" | "1" | "3" | "5";

export const RATING_TABS: Array<{
  id: RatingsTabRole;
  label: string;
  emptyLabel: string;
}> = [
  {
    id: "DEVELOPER",
    label: "Разработчики",
    emptyLabel: "Разработчики пока не найдены",
  },
  {
    id: "TEAMLEAD",
    label: "Тимлиды",
    emptyLabel: "Тимлиды пока не найдены",
  },
  {
    id: "MENTOR",
    label: "Менторы",
    emptyLabel: "Менторы пока не найдены",
  },
];

export const DEVELOPER_ROLE_FILTERS: Array<{
  value: DeveloperSpecialtyRole;
  label: string;
}> = [
  { value: "ALL", label: "Все роли" },
  { value: "FRONTEND", label: "Frontend" },
  { value: "BACKEND", label: "Backend" },
  { value: "FULLSTACK", label: "Fullstack" },
  { value: "MOBILE", label: "Mobile" },
  { value: "DEVOPS", label: "DevOps" },
  { value: "QA", label: "QA" },
  { value: "DESIGN", label: "UI/UX Дизайн" },
  { value: "DATA", label: "Data / ML" },
];

export const LEVEL_FILTER_OPTIONS: Array<{
  value: DeveloperLevelFilter;
  label: string;
}> = [
  { value: "ALL", label: "Все уровни" },
  { value: "JUNIOR", label: "Junior" },
  { value: "MIDDLE", label: "Middle" },
  { value: "SENIOR", label: "Senior" },
  { value: "LEAD", label: "Lead" },
  { value: "ARCHTECT", label: "Architect" },
];

export const SORT_OPTIONS: Array<{
  value: RatingsSortBy;
  label: string;
}> = [
  { value: "rating", label: "По рейтингу" },
  { value: "projects", label: "По завершённым проектам" },
  { value: "experience", label: "По опыту" },
];

export const EXPERIENCE_FILTER_OPTIONS: Array<{
  value: RatingsMinExperience;
  label: string;
}> = [
  { value: "0", label: "Любой опыт" },
  { value: "1", label: "Опыт от 1 года" },
  { value: "3", label: "Опыт от 3 лет" },
  { value: "5", label: "Опыт от 5 лет" },
];
import type { User, UserRole } from "@/api/auth/types";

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
];

export const SORT_OPTIONS: Array<{
  value: RatingsSortBy;
  label: string;
}> = [
  { value: "rating", label: "По рейтингу" },
  { value: "projects", label: "По завершённым проектам" },
  { value: "experience", label: "По опыту" },
];

const FRONTEND_KEYWORDS = [
  "frontend",
  "front-end",
  "фронтенд",
  "верстальщик",
  "react",
  "next.js",
  "nextjs",
  "vue",
  "nuxt",
  "angular",
  "svelte",
  "tailwind",
  "sass",
  "scss",
  "html",
  "css",
  "redux",
  "zustand",
];

const BACKEND_KEYWORDS = [
  "backend",
  "back-end",
  "бэкенд",
  "бэкэнд",
  "node.js",
  "nodejs",
  "nestjs",
  "express",
  "django",
  "fastapi",
  "flask",
  "spring",
  "java",
  "golang",
  "go",
  "rust",
  "c#",
  ".net",
  "asp.net",
  "php",
  "laravel",
  "symfony",
  "ruby",
  "rails",
  "postgresql",
  "postgres",
  "mysql",
  "mongodb",
  "redis",
  "graphql",
  "grpc",
  "prisma",
];

const ROLE_KEYWORDS: Record<Exclude<DeveloperSpecialtyRole, "ALL" | "FULLSTACK">, string[]> = {
  FRONTEND: FRONTEND_KEYWORDS,
  BACKEND: BACKEND_KEYWORDS,
  MOBILE: [
    "mobile",
    "мобильн",
    "ios",
    "android",
    "react native",
    "flutter",
    "dart",
    "swift",
    "kotlin",
    "swiftui",
  ],
  DEVOPS: [
    "devops",
    "sre",
    "cloud",
    "инфраструктур",
    "docker",
    "kubernetes",
    "k8s",
    "terraform",
    "ansible",
    "ci/cd",
    "aws",
    "gcp",
    "azure",
    "linux",
    "nginx",
  ],
  QA: [
    "qa",
    "тестиров",
    "quality assurance",
    "test",
    "playwright",
    "cypress",
    "selenium",
    "jest",
    "vitest",
    "автотест",
  ],
  DESIGN: [
    "design",
    "дизайн",
    "ui/ux",
    "ux/ui",
    "product designer",
    "ui designer",
    "ux designer",
    "figma",
    "sketch",
    "framer",
  ],
  DATA: [
    "data",
    "ml",
    "ai",
    "machine learning",
    "deep learning",
    "analytics",
    "аналитик",
    "data scientist",
    "data engineer",
    "python",
    "pytorch",
    "tensorflow",
    "pandas",
    "numpy",
    "spark",
    "etl",
  ],
};

const getSearchableDeveloperText = (user: User): string => {
  const stack = Array.isArray(user.techStack) ? user.techStack.join(" ") : "";
  return `${user.specialization ?? ""} ${user.bio ?? ""} ${stack}`.toLowerCase();
};

const hasAnyKeyword = (text: string, keywords: string[]): boolean => {
  return keywords.some((kw) => {
    if (kw.length <= 2) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|[^a-zа-я0-9])${escaped}([^a-zа-я0-9]|$)`, "i").test(
        text,
      );
    }
    return text.includes(kw);
  });
};

export const matchesDeveloperRole = (
  user: User,
  roleFilter: DeveloperSpecialtyRole,
): boolean => {
  if (roleFilter === "ALL") return true;

  const text = getSearchableDeveloperText(user);
  if (!text.trim()) return false;

  if (roleFilter === "FULLSTACK") {
    if (
      text.includes("fullstack") ||
      text.includes("full-stack") ||
      text.includes("full stack") ||
      text.includes("фуллстек") ||
      text.includes("фулстек")
    ) {
      return true;
    }
    return (
      hasAnyKeyword(text, FRONTEND_KEYWORDS) &&
      hasAnyKeyword(text, BACKEND_KEYWORDS)
    );
  }

  return hasAnyKeyword(text, ROLE_KEYWORDS[roleFilter]);
};



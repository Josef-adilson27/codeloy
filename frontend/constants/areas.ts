import { AreaItem, AreaOption } from "./types";


export type TaskAreaValue =
  | "ALL"
  | "FRONTEND"
  | "BACKEND"
  | "FULLSTACK"
  | "MOBILE"
  | "UI_UX"
  | "ARCHITECTURE"
  | "DATABASES"
  | "DEVOPS"
  | "QA"
  | "SECURITY"
  | "AI"
  | "ANALYTICS";

export type UserSpecialtyValue =
  | "ALL"
  | "FRONTEND"
  | "BACKEND"
  | "FULLSTACK"
  | "MOBILE"
  | "DEVOPS"
  | "QA"
  | "DESIGN"
  | "DATA";

interface AreaDefinition {
  name: string;
  label: string;
  icon: string;
  aliases?: readonly string[];
  isDirection?: boolean;
  inProjects?: boolean;
  inSpecializations?: boolean;
  taskValue?: Exclude<TaskAreaValue, "ALL">;
  taskLabel?: string;
  specialtyValue?: Exclude<UserSpecialtyValue, "ALL">;
  specialtyLabel?: string;
  ideaCategory?: string;
  articleCategory?: string;
}

const LUCIDE_ICON = (name: string) =>
  `https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/${name}.svg`;

const AREA_CATALOG: readonly AreaDefinition[] = [
  // Core software engineering directions
  {
    name: "Frontend",
    label: "Frontend",
    icon: LUCIDE_ICON("layout"),
    aliases: [
      "FRONTEND",
      "front-end",
      "frontend разработка",
      "фронтенд",
      "клиентская разработка",
    ],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "FRONTEND",
    taskLabel: "Frontend",
    specialtyValue: "FRONTEND",
    specialtyLabel: "Frontend",
    articleCategory: "Frontend",
  },
  {
    name: "Backend",
    label: "Backend",
    icon: LUCIDE_ICON("server"),
    aliases: [
      "BACKEND",
      "back-end",
      "backend разработка",
      "бэкенд",
      "api разработка",
      "серверная разработка",
    ],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "BACKEND",
    taskLabel: "Backend",
    specialtyValue: "BACKEND",
    specialtyLabel: "Backend",
    articleCategory: "Backend",
  },
  {
    name: "Fullstack",
    label: "Fullstack",
    icon: LUCIDE_ICON("blocks"),
    aliases: ["FULLSTACK", "full-stack", "fullstack разработка", "фуллстек"],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "FULLSTACK",
    taskLabel: "Fullstack",
    specialtyValue: "FULLSTACK",
    specialtyLabel: "Fullstack",
  },
  {
    name: "WEB",
    label: "Веб-разработка",
    icon: LUCIDE_ICON("globe"),
    aliases: ["web", "веб", "веб-разработка"],
    isDirection: true,
    inProjects: true,
    ideaCategory: "Web",
  },
  {
    name: "Mobile",
    label: "Мобильная разработка",
    icon: LUCIDE_ICON("smartphone"),
    aliases: ["MOBILE", "mobile", "мобильная разработка", "ios", "android"],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "MOBILE",
    taskLabel: "Mobile",
    specialtyValue: "MOBILE",
    specialtyLabel: "Mobile",
    ideaCategory: "Mobile",
  },
  {
    name: "Desktop",
    label: "Десктопные приложения",
    icon: LUCIDE_ICON("monitor"),
    aliases: ["desktop", "десктоп"],
    isDirection: true,
    inProjects: true,
  },
  {
    name: "SPA",
    label: "SPA",
    icon: LUCIDE_ICON("app-window"),
    aliases: ["single page application"],
    isDirection: true,
    inProjects: true,
  },
  {
    name: "PWA",
    label: "PWA",
    icon: LUCIDE_ICON("tablet-smartphone"),
    aliases: ["progressive web app"],
    isDirection: true,
    inProjects: true,
  },

  // Design, Architecture & Data
  {
    name: "UI/UX",
    label: "UI/UX дизайн",
    icon: LUCIDE_ICON("palette"),
    aliases: ["UI_UX", "ui/ux", "uiux", "DESIGN", "design", "дизайн"],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "UI_UX",
    taskLabel: "UI/UX",
    specialtyValue: "DESIGN",
    specialtyLabel: "UI/UX дизайн",
  },
  {
    name: "Architecture",
    label: "Архитектура",
    icon: LUCIDE_ICON("layers"),
    aliases: [
      "ARCHITECTURE",
      "архитектура",
      "system design",
      "системная архитектура",
    ],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "ARCHITECTURE",
    taskLabel: "Архитектура",
    articleCategory: "Архитектура",
  },
  {
    name: "Databases",
    label: "Базы данных",
    icon: LUCIDE_ICON("database"),
    aliases: ["DATABASES", "базы данных", "db", "database"],
    isDirection: true,
    inProjects: true,
    taskValue: "DATABASES",
    taskLabel: "Базы данных",
    articleCategory: "Базы данных",
  },

  // Infrastructure & Security
  {
    name: "DevOps",
    label: "DevOps",
    icon: LUCIDE_ICON("server-cog"),
    aliases: ["DEVOPS", "девопс"],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "DEVOPS",
    taskLabel: "DevOps",
    specialtyValue: "DEVOPS",
    specialtyLabel: "DevOps",
    articleCategory: "DevOps",
  },
  {
    name: "Cloud",
    label: "Облачные технологии",
    icon: LUCIDE_ICON("cloud"),
    aliases: ["cloud", "облачные технологии"],
    isDirection: true,
    inProjects: true,
  },
  {
    name: "CI/CD",
    label: "CI/CD",
    icon: LUCIDE_ICON("workflow"),
    aliases: ["cicd"],
    isDirection: true,
    inProjects: true,
  },
  {
    name: "Security",
    label: "Безопасность",
    icon: LUCIDE_ICON("shield-check"),
    aliases: [
      "SECURITY",
      "security",
      "безопасность",
      "cybersecurity",
      "infosec",
    ],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "SECURITY",
    taskLabel: "Security",
  },

  // AI & Data Science
  {
    name: "AI",
    label: "Искусственный интеллект",
    icon: LUCIDE_ICON("bot"),
    aliases: ["AI", "ai / ml", "ai/ml", "искусственный интеллект", "ии"],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "AI",
    taskLabel: "AI",
    ideaCategory: "AI / ML",
  },
  {
    name: "MachineLearning",
    label: "Машинное обучение",
    icon: LUCIDE_ICON("brain-circuit"),
    aliases: ["ml", "machine learning", "машинное обучение"],
    isDirection: true,
    inProjects: true,
  },
  {
    name: "DataScience",
    label: "Data Science",
    icon: LUCIDE_ICON("bar-chart-2"),
    aliases: ["DATA", "data science", "data"],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    specialtyValue: "DATA",
    specialtyLabel: "AI & Data",
  },
  {
    name: "BigData",
    label: "Big Data",
    icon: LUCIDE_ICON("hard-drive"),
    aliases: ["big data"],
    isDirection: true,
    inProjects: true,
  },
  {
    name: "Analytics",
    label: "Аналитика данных",
    icon: LUCIDE_ICON("line-chart"),
    aliases: ["ANALYTICS", "analytics", "аналитика", "аналитика данных"],
    isDirection: true,
    inProjects: true,
    taskValue: "ANALYTICS",
    taskLabel: "Analytics",
  },

  // QA, Gaming, Blockchain, Embedded
  {
    name: "QA",
    label: "Тестирование",
    icon: LUCIDE_ICON("flask-conical"),
    aliases: ["QA", "qa", "testing", "тестирование"],
    isDirection: true,
    inProjects: true,
    inSpecializations: true,
    taskValue: "QA",
    taskLabel: "QA",
    specialtyValue: "QA",
    specialtyLabel: "QA",
    articleCategory: "Тестирование",
  },
  {
    name: "Automation",
    label: "Автоматизация тестирования",
    icon: LUCIDE_ICON("cog"),
    aliases: ["qa automation", "автоматизация"],
    isDirection: true,
    inProjects: true,
  },
  {
    name: "GameDev",
    label: "Разработка игр",
    icon: LUCIDE_ICON("gamepad-2"),
    aliases: ["gamedev", "геймдев", "разработка игр"],
    isDirection: true,
    inProjects: true,
    ideaCategory: "GameDev",
  },
  {
    name: "Blockchain",
    label: "Блокчейн",
    icon: LUCIDE_ICON("link-2"),
    aliases: ["web3", "блокчейн"],
    isDirection: true,
    inProjects: true,
  },
  {
    name: "Embedded",
    label: "Embedded / IoT",
    icon: LUCIDE_ICON("cpu"),
    aliases: ["iot", "embedded", "embedded / iot"],
    isDirection: true,
    inProjects: true,
  },

  // Ecosystem & Content Directions (Ideas / Articles)
  {
    name: "DevTools",
    label: "DevTools",
    icon: LUCIDE_ICON("wrench"),
    aliases: ["developer tools"],
    isDirection: true,
    ideaCategory: "DevTools",
  },
  {
    name: "SaaS",
    label: "SaaS",
    icon: LUCIDE_ICON("cloud-cog"),
    isDirection: true,
    ideaCategory: "SaaS",
  },
  {
    name: "Open Source",
    label: "Open Source",
    icon: LUCIDE_ICON("git-branch"),
    aliases: ["opensource"],
    isDirection: true,
    ideaCategory: "Open Source",
  },
  {
    name: "Карьера и опыт",
    label: "Карьера и опыт",
    icon: LUCIDE_ICON("briefcase"),
    aliases: ["career", "карьера"],
    articleCategory: "Карьера и опыт",
  },
  {
    name: "Другое",
    label: "Другое",
    icon: LUCIDE_ICON("folder"),
    aliases: ["other"],
    ideaCategory: "Другое",
    articleCategory: "Другое",
  },
] as const;

/**
 * 1. Единый глобальный строковый список всех направлений проекта.
 */
export const ALL_AREAS: readonly string[] = AREA_CATALOG.filter(
  (item) => item.isDirection,
).map((item) => item.name);

/**
 * 2. Производный список направлений с индивидуальными иконками { name, icon }.
 */
export const AREAS_WITH_ICONS: readonly AreaItem[] = AREA_CATALOG.filter(
  (item) => item.isDirection,
).map(({ name, icon }) => ({ name, icon }));

/**
 * Общий список опций направлений для селектов.
 */
export const AREA_OPTIONS: readonly AreaOption[] = AREA_CATALOG.filter(
  (item) => item.isDirection,
).map(({ name, label, icon }) => ({
  value: name,
  label,
  icon,
}));

/**
 * Направления для создания/редактирования проектов.
 */
export const PROJECT_AREA_OPTIONS: AreaOption[] = AREA_CATALOG.filter(
  (item) => item.inProjects,
).map(({ name, label, icon }) => ({
  value: name,
  label,
  icon,
}));

/**
 * Быстрые пресеты направлений для специализации пользователя.
 */
export const SPECIALIZATION_PRESETS: readonly string[] = AREA_CATALOG.filter(
  (item) => item.inSpecializations,
).map((item) => item.name);

/**
 * Направления для доски задач (совместимы с TaskArea).
 */
export const TASK_AREA_OPTIONS: { value: TaskAreaValue; label: string }[] = [
  { value: "ALL", label: "Все области" },
  ...AREA_CATALOG.filter((item) => Boolean(item.taskValue)).map((item) => ({
    value: item.taskValue as Exclude<TaskAreaValue, "ALL">,
    label: item.taskLabel ?? item.label,
  })),
];

/**
 * Направления для фильтрации пользователей в поиске (совместимы с UserSpecialtyFilter).
 */
export const USER_SPECIALTY_OPTIONS: {
  value: UserSpecialtyValue;
  label: string;
}[] = [
  { value: "ALL", label: "Все направления" },
  ...AREA_CATALOG.filter((item) => Boolean(item.specialtyValue)).map(
    (item) => ({
      value: item.specialtyValue as Exclude<UserSpecialtyValue, "ALL">,
      label: item.specialtyLabel ?? item.label,
    }),
  ),
];

/**
 * Категории идей, производные от единого каталога направлений.
 */
const IDEA_CATEGORY_ORDER = [
  "Web",
  "Mobile",
  "AI / ML",
  "DevTools",
  "SaaS",
  "GameDev",
  "Open Source",
  "Другое",
] as const;

export const IDEA_AREA_CATEGORIES: readonly string[] = IDEA_CATEGORY_ORDER.filter(
  (category) => AREA_CATALOG.some((item) => item.ideaCategory === category),
);

/**
 * Категории статей, производные от единого каталога направлений.
 */
const ARTICLE_CATEGORY_ORDER = [
  "Архитектура",
  "Frontend",
  "Backend",
  "DevOps",
  "Базы данных",
  "Тестирование",
  "Карьера и опыт",
  "Другое",
] as const;

export const ARTICLE_AREA_CATEGORIES: readonly string[] =
  ARTICLE_CATEGORY_ORDER.filter((category) =>
    AREA_CATALOG.some((item) => item.articleCategory === category),
  );

// O(1) словарь поиска по имени, value, label, taskValue, specialtyValue и алиасам
const areaLookupMap = new Map<string, AreaDefinition>();
for (const entry of AREA_CATALOG) {
  areaLookupMap.set(entry.name.toLowerCase(), entry);
  areaLookupMap.set(entry.label.toLowerCase(), entry);
  if (entry.taskValue) {
    areaLookupMap.set(entry.taskValue.toLowerCase(), entry);
  }
  if (entry.specialtyValue) {
    areaLookupMap.set(entry.specialtyValue.toLowerCase(), entry);
  }
  if (entry.ideaCategory) {
    areaLookupMap.set(entry.ideaCategory.toLowerCase(), entry);
  }
  if (entry.articleCategory) {
    areaLookupMap.set(entry.articleCategory.toLowerCase(), entry);
  }
  if (entry.aliases) {
    for (const alias of entry.aliases) {
      areaLookupMap.set(alias.toLowerCase(), entry);
    }
  }
}

export const getAreaEntry = (
  value?: string | null,
): AreaDefinition | undefined => {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) return undefined;
  return areaLookupMap.get(normalized);
};

export const getAreaLabel = (
  value?: string | null,
  fallback = "",
): string => {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  if (trimmed.toUpperCase() === "ALL") return "Все области";
  const entry = getAreaEntry(trimmed);
  return entry?.label ?? trimmed;
};

export const getAreaIcon = (
  value?: string | null,
): AreaItem | undefined => {
  const entry = getAreaEntry(value);
  return entry ? { name: entry.name, icon: entry.icon } : undefined;
};

export const resolveAreaValue = (
  value?: string | null,
  fallbackValue: string = PROJECT_AREA_OPTIONS[0]?.value ?? "Frontend",
): string => {
  const trimmed = value?.trim();
  if (!trimmed) return fallbackValue;
  const matched = PROJECT_AREA_OPTIONS.find(
    (opt) => opt.value.toLowerCase() === trimmed.toLowerCase(),
  );
  if (matched) return matched.value;
  const entry = getAreaEntry(trimmed);
  if (entry?.inProjects) return entry.name;
  return trimmed;
};

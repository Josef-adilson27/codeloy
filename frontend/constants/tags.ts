import { TECHNOLOGIES_WITH_ICONS } from "./technologies";



export type TagItem = {
  name: string;
  icon: string;
};

interface TagDefinition extends TagItem {
  aliases?: readonly string[];
  invertOnDark?: boolean;
  isPreset?: boolean;
}

const LUCIDE_ICON = (name: string) =>
  `https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/${name}.svg`;

// Переиспользуем отдельные SVG иконок технологий для технологических тегов
const techIconByName = new Map<string, string>(
  TECHNOLOGIES_WITH_ICONS.map((item) => [item.name.toLowerCase(), item.icon]),
);

const TAG_CATALOG: readonly TagDefinition[] = [
  // Технологические теги
  {
    name: "TypeScript",
    icon: techIconByName.get("typescript") ?? LUCIDE_ICON("code-2"),
    aliases: ["ts"],
    isPreset: true,
  },
  {
    name: "JavaScript",
    icon: techIconByName.get("javascript") ?? LUCIDE_ICON("code-2"),
    aliases: ["js"],
  },
  {
    name: "React",
    icon: techIconByName.get("react") ?? LUCIDE_ICON("atom"),
    aliases: ["reactjs"],
    isPreset: true,
  },
  {
    name: "Next.js",
    icon: techIconByName.get("next.js") ?? LUCIDE_ICON("layers"),
    aliases: ["nextjs"],
    invertOnDark: true,
    isPreset: true,
  },
  {
    name: "Vue.js",
    icon: techIconByName.get("vue.js") ?? LUCIDE_ICON("layers"),
    aliases: ["vue"],
  },
  {
    name: "Angular",
    icon: techIconByName.get("angular") ?? LUCIDE_ICON("shield"),
  },
  {
    name: "Node.js",
    icon: techIconByName.get("node.js") ?? LUCIDE_ICON("server"),
    aliases: ["node"],
  },
  {
    name: "NestJS",
    icon: techIconByName.get("nestjs") ?? LUCIDE_ICON("server"),
    aliases: ["nest"],
    isPreset: true,
  },
  {
    name: "Python",
    icon: techIconByName.get("python") ?? LUCIDE_ICON("terminal"),
  },
  {
    name: "Go",
    icon: techIconByName.get("go") ?? LUCIDE_ICON("cpu"),
    aliases: ["golang"],
  },
  {
    name: "Rust",
    icon: techIconByName.get("rust") ?? LUCIDE_ICON("cog"),
    invertOnDark: true,
  },
  {
    name: "PostgreSQL",
    icon: techIconByName.get("postgresql") ?? LUCIDE_ICON("database"),
    aliases: ["postgres", "sql"],
    isPreset: true,
  },
  {
    name: "MongoDB",
    icon: techIconByName.get("mongodb") ?? LUCIDE_ICON("database"),
  },
  {
    name: "Redis",
    icon: techIconByName.get("redis") ?? LUCIDE_ICON("zap"),
  },
  {
    name: "Docker",
    icon: techIconByName.get("docker") ?? LUCIDE_ICON("container"),
    isPreset: true,
  },
  {
    name: "Kubernetes",
    icon: techIconByName.get("kubernetes") ?? LUCIDE_ICON("boxes"),
    aliases: ["k8s"],
  },
  {
    name: "GraphQL",
    icon: techIconByName.get("graphql") ?? LUCIDE_ICON("share-2"),
  },
  {
    name: "Git",
    icon: techIconByName.get("git") ?? LUCIDE_ICON("git-branch"),
  },
  {
    name: "Tailwind CSS",
    icon: techIconByName.get("tailwind css") ?? LUCIDE_ICON("palette"),
    aliases: ["tailwind"],
  },
  {
    name: "Linux",
    icon: techIconByName.get("linux") ?? LUCIDE_ICON("terminal"),
  },

  // Тематические и инженерные теги (статьи, видео, задачи)
  {
    name: "Алгоритмы",
    icon: LUCIDE_ICON("cpu"),
    aliases: ["algorithms", "algo"],
    invertOnDark: true,
    isPreset: true,
  },
  {
    name: "Best Practices",
    icon: LUCIDE_ICON("award"),
    aliases: ["лучшие практики"],
    invertOnDark: true,
    isPreset: true,
  },
  {
    name: "Архитектура",
    icon: LUCIDE_ICON("layers"),
    aliases: ["architecture"],
    invertOnDark: true,
  },
  {
    name: "Clean Code",
    icon: LUCIDE_ICON("sparkles"),
    aliases: ["чистый код"],
    invertOnDark: true,
  },
  {
    name: "Паттерны",
    icon: LUCIDE_ICON("puzzle"),
    aliases: ["patterns", "design patterns"],
    invertOnDark: true,
  },
  {
    name: "Производительность",
    icon: LUCIDE_ICON("gauge"),
    aliases: ["performance", "оптимизация"],
    invertOnDark: true,
  },
  {
    name: "Безопасность",
    icon: LUCIDE_ICON("shield-check"),
    aliases: ["security"],
    invertOnDark: true,
  },
  {
    name: "Тестирование",
    icon: LUCIDE_ICON("flask-conical"),
    aliases: ["testing", "qa"],
    invertOnDark: true,
  },
  {
    name: "CI/CD",
    icon: LUCIDE_ICON("workflow"),
    aliases: ["cicd"],
    invertOnDark: true,
  },
  {
    name: "DevOps",
    icon: LUCIDE_ICON("server-cog"),
    invertOnDark: true,
  },
  {
    name: "Frontend",
    icon: LUCIDE_ICON("layout"),
    invertOnDark: true,
  },
  {
    name: "Backend",
    icon: LUCIDE_ICON("server"),
    invertOnDark: true,
  },
  {
    name: "Fullstack",
    icon: LUCIDE_ICON("blocks"),
    invertOnDark: true,
  },
  {
    name: "Базы данных",
    icon: LUCIDE_ICON("database"),
    aliases: ["databases", "db"],
    invertOnDark: true,
  },
  {
    name: "UI/UX",
    icon: LUCIDE_ICON("palette"),
    aliases: ["дизайн", "design"],
    invertOnDark: true,
  },
  {
    name: "API",
    icon: LUCIDE_ICON("webhook"),
    aliases: ["rest", "rest api"],
    invertOnDark: true,
  },
  {
    name: "Микросервисы",
    icon: LUCIDE_ICON("network"),
    aliases: ["microservices"],
    invertOnDark: true,
  },
  {
    name: "Интервью",
    icon: LUCIDE_ICON("mic"),
    aliases: ["interview", "собеседование"],
    invertOnDark: true,
  },
  {
    name: "Карьера",
    icon: LUCIDE_ICON("briefcase"),
    aliases: ["career"],
    invertOnDark: true,
  },
  {
    name: "Менторство",
    icon: LUCIDE_ICON("graduation-cap"),
    aliases: ["mentoring"],
    invertOnDark: true,
  },
  {
    name: "Код-ревью",
    icon: LUCIDE_ICON("git-pull-request"),
    aliases: ["code review"],
    invertOnDark: true,
  },
  {
    name: "Рефакторинг",
    icon: LUCIDE_ICON("wrench"),
    aliases: ["refactoring"],
    invertOnDark: true,
  },
  {
    name: "Гайд",
    icon: LUCIDE_ICON("book-open"),
    aliases: ["guide", "туториал", "tutorial"],
    invertOnDark: true,
  },
  {
    name: "Open Source",
    icon: LUCIDE_ICON("git-branch"),
    invertOnDark: true,
  },
  {
    name: "AI / ML",
    icon: LUCIDE_ICON("bot"),
    aliases: ["ai", "ml"],
    invertOnDark: true,
  },
  {
    name: "Agile",
    icon: LUCIDE_ICON("kanban"),
    aliases: ["scrum"],
    invertOnDark: true,
  },
  {
    name: "Bugfix",
    icon: LUCIDE_ICON("bug"),
    aliases: ["багфикс", "bug"],
    invertOnDark: true,
  },
  {
    name: "Feature",
    icon: LUCIDE_ICON("rocket"),
    aliases: ["фича"],
    invertOnDark: true,
  },
  {
    name: "Документация",
    icon: LUCIDE_ICON("file-text"),
    aliases: ["docs"],
    invertOnDark: true,
  },
] as const;

/**
 * 1. Единый глобальный строковый список тегов.
 */
export const ALL_TAGS: readonly string[] = TAG_CATALOG.map((item) => item.name);

/**
 * 2. Производный список тегов с индивидуальными иконками { name, icon }.
 */
export const TAGS_WITH_ICONS: readonly TagItem[] = TAG_CATALOG.map(
  ({ name, icon }) => ({ name, icon }),
);

/**
 * Быстрые пресеты тегов, производные от единого списка.
 */
export const TAG_PRESETS: readonly string[] = TAG_CATALOG.filter(
  (item) => item.isPreset,
).map((item) => item.name);

const tagLookupMap = new Map<string, TagDefinition>();
for (const entry of TAG_CATALOG) {
  tagLookupMap.set(entry.name.toLowerCase(), entry);
  if (entry.aliases) {
    for (const alias of entry.aliases) {
      tagLookupMap.set(alias.toLowerCase(), entry);
    }
  }
}

export const getTagEntry = (name: string): TagDefinition | undefined => {
  const normalized = name.trim().replace(/^#/, "").toLowerCase();
  if (!normalized) return undefined;
  return tagLookupMap.get(normalized);
};

export const getTagIcon = (name: string): TagItem | undefined => {
  const entry = getTagEntry(name);
  return entry ? { name: entry.name, icon: entry.icon } : undefined;
};

export const getTagIcons = (names: readonly string[]): TagItem[] => {
  const seen = new Set<string>();
  const result: TagItem[] = [];
  for (const name of names) {
    const item = getTagIcon(name);
    if (!item) continue;
    const key = item.name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
};

export const shouldInvertTagIcon = (name: string): boolean => {
  const entry = getTagEntry(name);
  if (entry?.invertOnDark) return true;
  const clean = name.trim().replace(/^#/, "").toLowerCase();
  return clean === "next.js" || clean === "nextjs" || clean === "rust";
};

export const normalizeTagList = (
  value: readonly string[] | string | null | undefined,
): string[] => {
  if (!value) return [];
  const rawList = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(",")
      : [];

  const seen = new Set<string>();
  const normalized: string[] = [];

  for (const item of rawList) {
    const trimmed = String(item ?? "").trim().replace(/^#/, "");
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    normalized.push(trimmed);
  }

  return normalized;
};
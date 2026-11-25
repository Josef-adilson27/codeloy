export const ARTICLE_CATEGORIES = [
  "Архитектура",
  "Frontend",
  "Backend",
  "DevOps",
  "Базы данных",
  "Тестирование",
  "Карьера и опыт",
  "Другое",
] as const;

export const ARTICLE_TAG_PRESETS = [
  "TypeScript",
  "React",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "Docker",
  "Алгоритмы",
  "Best Practices",
] as const;

export const DEFAULT_ARTICLE_TEMPLATE = `## Введение

Кратко опишите проблему или тему, которой посвящена статья.

## Основная часть

Разделите материал на логические разделы, добавляйте примеры кода:

\`\`\`ts
export function greet(name: string): string {
  return \`Привет, \${name}!\`;
}
\`\`\`

## Итоги

- Ключевой вывод 1
- Ключевой вывод 2
`;

export const pluralizeRu = (
  count: number,
  forms: [string, string, string],
): string => {
  const abs = Math.abs(count) % 100;
  const lastDigit = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (lastDigit > 1 && lastDigit < 5) return forms[1];
  if (lastDigit === 1) return forms[0];
  return forms[2];
};

export const stripMarkdownPreview = (
  markdown: string,
  maxLength = 220,
): string => {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_~>|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength).trimEnd()}...`;
};

export const formatArticleDate = (iso: string): string => {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
};

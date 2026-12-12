export const IDEA_CATEGORIES = [
  "Web",
  "Mobile",
  "AI / ML",
  "DevTools",
  "SaaS",
  "GameDev",
  "Open Source",
  "Другое",
] as const;

export const IDEA_TECH_PRESETS = [
  "TypeScript",
  "React",
  "Next.js",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Python",
  "Docker",
] as const;
export const IDEA_CATEGORY_OPTIONS = IDEA_CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));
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

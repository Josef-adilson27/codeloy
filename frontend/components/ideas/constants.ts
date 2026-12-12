import { IDEA_AREA_CATEGORIES } from "@/constants/areas";

export const IDEA_CATEGORIES = IDEA_AREA_CATEGORIES;

export { TECH_STACK_PRESETS as IDEA_TECH_PRESETS } from "@/constants/technologies";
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

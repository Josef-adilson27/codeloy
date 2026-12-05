import { Transform } from "class-transformer";

// techStack

export function StringToArrayWithCapitalize(separator: string = ',') {
  return Transform(({ value }) => {
    const capitalize = (str: string) => {
      if (!str) return '';
      const trimmed = str.trim();
      if (!trimmed) return '';
      return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
    };

    let result: string[] = [];

    if (typeof value === 'string') {
      result = value.split(separator).map(capitalize).filter(Boolean);
    } else if (Array.isArray(value)) {
      result = value
        .map((item) => (typeof item === 'string' ? capitalize(item) : item))
        .filter(Boolean);
    }

    // ✅ Удаляем дубликаты (регистронезависимо, т.к. capitalize уже привёл к единому виду)
    return [...new Set(result)];
  });
}
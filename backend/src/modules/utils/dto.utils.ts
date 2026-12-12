import { Transform } from "class-transformer";

// techStack

export function StringToArrayWithCapitalize(separator: string = ',') {
  return Transform(({ value }) => {
    if (value === undefined || value === null) return undefined;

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
        .map((item) => (typeof item === 'string' ? capitalize(item) : ''))
        .filter(Boolean);
    }

    return [...new Set(result)];
  });
}
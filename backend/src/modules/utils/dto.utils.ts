import { Transform } from 'class-transformer';

export interface NormalizeStringListOptions {
  separator?: string;
  capitalize?: boolean;
  emptyAsUndefined?: boolean;
}

const capitalizeToken = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
};

export const deduplicateWordsInText = (value: string): string => {
  const words = value.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return words[0] ?? '';

  const seenWords = new Set<string>();
  const uniqueWords: string[] = [];

  for (const word of words) {
    const key = word.toLowerCase();
    if (seenWords.has(key)) continue;
    seenWords.add(key);
    uniqueWords.push(word);
  }

  return uniqueWords.join(' ');
};

export const normalizeUniqueStringList = (
  value: unknown,
  options: NormalizeStringListOptions = {},
): string[] | undefined => {
  if (value === undefined || value === null) return undefined;

  const {
    separator = ',',
    capitalize = false,
    emptyAsUndefined = false,
  } = options;

  let rawItems: string[] = [];

  if (typeof value === 'string') {
    rawItems = value.split(separator);
  } else if (Array.isArray(value)) {
    rawItems = value.flatMap((item) =>
      typeof item === 'string' ? item.split(separator) : [],
    );
  } else {
    return emptyAsUndefined ? undefined : [];
  }

  const seenItems = new Set<string>();
  const result: string[] = [];

  for (const item of rawItems) {
    const cleaned = deduplicateWordsInText(item);
    if (!cleaned) continue;

    const formatted = capitalize ? capitalizeToken(cleaned) : cleaned;
    if (!formatted) continue;

    const key = formatted.toLowerCase();
    if (seenItems.has(key)) continue;

    seenItems.add(key);
    result.push(formatted);
  }

  if (emptyAsUndefined && result.length === 0) {
    return undefined;
  }

  return result;
};

// techStack

export function StringToArrayWithCapitalize(separator: string = ',') {
  return Transform(({ value }) =>
    normalizeUniqueStringList(value, { separator, capitalize: true }),
  );
}

export function RemoveDuplicateWords(
  separator: string = ',',
  options: Omit<NormalizeStringListOptions, 'separator' | 'capitalize'> = {},
) {
  return Transform(({ value }) =>
    normalizeUniqueStringList(value, {
      separator,
      capitalize: false,
      emptyAsUndefined: options.emptyAsUndefined,
    }),
  );
}
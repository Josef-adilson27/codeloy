import { TechItem, TECHNOLOGIES } from "./consts";


/**
 * Найти иконку по названию технологии
 */
export const getTechIcon = (name: string): TechItem | undefined => {
  return TECHNOLOGIES.find(
    (tech) => tech.name.toLowerCase() === name.toLowerCase(),
  );
};

/**
 * Получить массив иконок для массива названий
 */
export const getTechIcons = (names: string[]): TechItem[] => {
  return names
    .map((name) => getTechIcon(name))
    .filter((tech): tech is TechItem => Boolean(tech));
};
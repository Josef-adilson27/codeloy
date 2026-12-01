// components/ui/Breadcrumbs.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { FiChevronRight } from "react-icons/fi";

const SEGMENT_LABELS: Record<string, string> = {
  user:"Пользователь",
  search:"Поиск",
  profile: "Профиль",
  account: "Аккаунт",
  projects: "Проекты",
  project: "Проект",
  completed_projects: "Завершённые проекты",
  experience: "Опыт работы",
  videos: "Видео",
  settings: "Настройки",
  admin: "Админ-панель",
  dashboard: "Дашборд",
  tasks: "Задачи",
  edit_project: "Редактировать проект",
  create_project: "Создать проект",
};


/**
 * Сегменты, у которых нет собственной страницы: существует только /сегмент/[id].
 * Крошка такого сегмента вместе с id ведёт на /сегмент/[id], а не на несуществующий /сегмент
 */
const DYNAMIC_SEGMENTS = new Set(["user", "project", "edit_project"]);

// Константа вне компонента: новый {} на каждый рендер сбивал бы useMemo
const EMPTY_LABELS: Record<string, string> = {};

const ID_PATTERN = /^[a-z0-9-]{20,}$/i;
const isIdSegment = (segment: string) => ID_PATTERN.test(segment);

interface Crumb {
  path: string;
  label: string;
  href: string;
  isLast: boolean;
  isLink: boolean;
}

interface BreadcrumbsProps {
  homeUrl?: string;
  homeLabel?: string;
  showHomeIcon?: boolean;
  /**
   * Кастомные названия по полному пути. Для крошки с id ключ это путь вместе с id:
   * { "/profile/search/user/<id>": "Иван Петров" }
   */
  labels?: Record<string, string>;
  hideOnHome?: boolean;
  className?: string;
}

const formatSegment = (segment: string): string => {
  if (SEGMENT_LABELS[segment]) return SEGMENT_LABELS[segment];

  // UUID / cuid / длинные ID → "…"
  if (isIdSegment(segment) || segment.length > 30) return "…";

  return segment
    .replace(/-/g, " ")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

export const Breadcrumbs = ({
  homeUrl = "/",
  homeLabel = "Главная",
  labels = EMPTY_LABELS,
  hideOnHome = true,
  className = "",
}: BreadcrumbsProps) => {
  const pathname = usePathname();

  const items = useMemo<Crumb[]>(() => {
    const segments = pathname.split("/").filter(Boolean);
    const normalizedHome = homeUrl.replace(/\/$/, "") || "/";

    if (pathname === normalizedHome) {
      return [
        { path: normalizedHome, label: homeLabel, href: normalizedHome, isLast: true, isLink: false },
      ];
    }

    // Если homeUrl = /profile, а мы на /profile/account, отбрасываем
    // сегменты homeUrl, чтобы не дублировать "Профиль"
    let segmentsToRender = segments;
    if (normalizedHome !== "/") {
      const homeSegments = normalizedHome.split("/").filter(Boolean);
      const startsWithHome = homeSegments.every((seg, i) => segments[i] === seg);
      if (startsWithHome) segmentsToRender = segments.slice(homeSegments.length);
    }

    const breadcrumbs: Crumb[] = [
      {
        path: normalizedHome,
        label: homeLabel,
        href: normalizedHome,
        isLast: segmentsToRender.length === 0,
        isLink: segmentsToRender.length > 0,
      },
    ];

    let currentPath = normalizedHome === "/" ? "" : normalizedHome;

    for (let i = 0; i < segmentsToRender.length; i++) {
      const segment = segmentsToRender[i];
      currentPath += `/${segment}`;
      const segmentPath = currentPath; // путь без id, нужен для подписи
      const next = segmentsToRender[i + 1];

      // "user" + "<id>" склеиваем в одну крошку, которая ведёт на /user/<id>
      if (DYNAMIC_SEGMENTS.has(segment) && next !== undefined) {
        currentPath += `/${next}`;
        i++; // id уже учтён, отдельной крошкой не показываем

        const isLast = i === segmentsToRender.length - 1;
        breadcrumbs.push({
          path: currentPath,
          label:
            labels[currentPath] || labels[segmentPath] || formatSegment(segment),
          href: currentPath,
          isLast,
          isLink: !isLast,
        });
        continue;
      }

      const isLast = i === segmentsToRender.length - 1;
      breadcrumbs.push({
        path: segmentPath,
        label: labels[segmentPath] || formatSegment(segment),
        href: segmentPath,
        isLast,
        // Ссылка только если туда есть куда идти: не последняя крошка,
        // не динамический сегмент без id и не одинокий id
        isLink: !isLast && !DYNAMIC_SEGMENTS.has(segment) && !isIdSegment(segment),
      });
    }

    return breadcrumbs;
  }, [pathname, homeUrl, homeLabel, labels]);

  if (hideOnHome && items.length <= 1) return null;

  return (
    <nav aria-label="Хлебные крошки" className={`w-full ${className}`}>
      <ol className="flex items-center flex-wrap gap-1 text-sm">
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-1">
            {index > 0 && (
              <FiChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
            )}

            {item.isLink ? (
              <Link
                href={item.href}
                className="px-2 py-1 rounded-md text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors truncate max-w-[200px]"
                title={item.label}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={item.isLast ? "page" : undefined}
                className={`px-2 py-1 truncate max-w-[200px] ${
                  item.isLast ? "text-gray-200 font-medium" : "text-gray-500"
                }`}
                title={item.label}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
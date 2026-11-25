// components/ui/Breadcrumbs.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { FiChevronRight } from "react-icons/fi";

const SEGMENT_LABELS: Record<string, string> = {
  profile: "Профиль",
  account: "Аккаунт",
  projects: "Проекты",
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

interface BreadcrumbsProps {
  /** URL «домашней» страницы. По умолчанию "/" */
  homeUrl?: string;
  /** Название «домашней» страницы. По умолчанию "Главная" */
  homeLabel?: string;
  /** Показывать ли иконку дома для первого элемента. По умолчанию true */
  showHomeIcon?: boolean;
  /** Кастомные названия для конкретных путей */
  labels?: Record<string, string>;
  /** Скрывать ли крошки, если мы на «домашней» странице. По умолчанию true */
  hideOnHome?: boolean;
  className?: string;
}

const formatSegment = (segment: string): string => {
  if (SEGMENT_LABELS[segment]) return SEGMENT_LABELS[segment];

  // UUID / cuid / длинные ID → "…"
  if (/^[a-z0-9]{20,}$/i.test(segment) || segment.length > 30) {
    return "…";
  }

  return segment
    .replace(/-/g, " ")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

export const Breadcrumbs = ({
  homeUrl = "/",
  homeLabel = "Главная",
  labels = {},
  hideOnHome = true,
  className = "",
}: BreadcrumbsProps) => {

  const pathname = usePathname();
  const nonClickableSegments: string[] = ["user", "project", "edit_project"];
  
  const items = useMemo(() => {
    // Убираем пустые сегменты
    const segments = pathname.split("/").filter(Boolean);

    // Нормализуем homeUrl (убираем trailing slash)
    const normalizedHome = homeUrl.replace(/\/$/, "") || "/";

    // Если мы на домашней — показываем только её
    if (pathname === normalizedHome) {
      return [{ label: homeLabel, href: normalizedHome, isLast: true }];
    }

    // Если homeUrl = /profile, а мы на /profile/account — нужно
    // отбросить сегменты homeUrl, чтобы не дублировать "Профиль"
    let segmentsToRender = segments;

    if (normalizedHome !== "/") {
      const homeSegments = normalizedHome.split("/").filter(Boolean);
      const startsWithHome = homeSegments.every(
        (seg, i) => segments[i] === seg,
      );

      if (startsWithHome) {
        segmentsToRender = segments.slice(homeSegments.length);
      }
    }

    // Первый элемент — домашняя
    const breadcrumbs = [
      {
        label: homeLabel,
        href: normalizedHome,
        isLast: segmentsToRender.length === 0,
      },
    ];

    // Строим путь для следующих сегментов
    let currentPath = normalizedHome === "/" ? "" : normalizedHome;

    segmentsToRender.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === segmentsToRender.length - 1;

      // Приоритет: кастомный лейбл → карта → форматирование
      const customLabel = labels[currentPath];
      const label = customLabel || formatSegment(segment);

      breadcrumbs.push({
        label,
        href: currentPath,
        isLast,
      });
    });

    return breadcrumbs;
  }, [pathname, homeUrl, homeLabel, labels]);

  // Скрываем на домашней
  if (hideOnHome && items.length <= 1) return null;

  return (
    <nav aria-label="Хлебные крошки" className={`w-full ${className}`}>
      <ol className="flex items-center flex-wrap gap-1 text-sm">
        {items.map((item, index) => {
          const segment = item.href.split("/").pop() ?? "";
          const isLast = item.isLast;
          const isNonClickable =
            isLast ||
            nonClickableSegments.includes(segment) ||
            /^[a-z0-9-]{20,}$/i.test(segment); // 👈 динамический ID

          return (
            <li key={item.href} className="flex items-center gap-1">
              {index > 0 && (
                <FiChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
              )}
              {isNonClickable ? (
                <span
                  className="px-2 py-1 text-gray-200 font-medium truncate max-w-[200px]"
                  title={item.label}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="px-2 py-1 rounded-md text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors truncate max-w-[200px]"
                  title={item.label}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

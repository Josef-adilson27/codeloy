// components/ui/Breadcrumbs.tsx
"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { FiChevronRight } from "react-icons/fi";

const SEGMENT_LABELS: Record<string, string> = {
  profile: "Профиль",
  account: "Аккаунт",
  search: "Поиск",
  user: "Пользователь",
  project: "Проект",
  projects: "Проекты",
  completed_project: "Завершённый проект",
  completed_projects: "Завершённые проекты",
  create_project: "Создать проект",
  edit_project: "Редактировать проект",
  create_employer_project: "Создать проект работодателя",
  search_employer_project: "Проекты работодателей",
  employer_vacancies: "Вакансии",
  vacancies_list: "Список вакансий",
  create: "Создать",
  edit: "Редактировать",
  articles: "Статьи",
  chat: "Чат",
  ideas: "Идеи",
  join_requests: "Заявки на вступление",
  marks: "Оценки",
  how_to_mark: "Как оценивать",
  polygon: "Полигон",
  ratings: "Рейтинги",
  votes: "Голосования",
  experience: "Опыт работы",
  videos: "Видео",
  settings: "Настройки",
  admin: "Админ-панель",
  dashboard: "Дашборд",
  tasks: "Задачи",
  "for-employers": "Работодателям",
  privacy_policy: "Политика конфиденциальности",
  backend_health: "Статус сервиса",
};

/**
 * Сегменты без собственной страницы: существует только /сегмент/[id].
 * Следующий сегмент склеивается как [id], только если это не известный статический маршрут.
 */
const DYNAMIC_SEGMENTS = new Set([
  "user",
  "project",
  "edit_project",
  "completed_project",
]);

const EMPTY_LABELS: Record<string, string> = {};
const LAST_USER_ID_STORAGE_KEY = "breadcrumbs:lastUserId";

const ID_PATTERN =
  /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9]{20,})$/i;
const isIdSegment = (segment: string) => ID_PATTERN.test(segment);

const isKnownStaticSegment = (segment?: string) =>
  Boolean(segment && (segment in SEGMENT_LABELS || DYNAMIC_SEGMENTS.has(segment)));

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
  const searchParams = useSearchParams();
  const queryUserId = searchParams.get("userId");
  const [storedUserId, setStoredUserId] = useState<string | null>(null);

  useEffect(() => {
    const match = pathname.match(/^\/profile\/search\/user\/([^/]+)$/);
    const visitedUserId =
      match && match[1] !== "completed_project" ? match[1] : null;

    try {
      if (visitedUserId) {
        sessionStorage.setItem(LAST_USER_ID_STORAGE_KEY, visitedUserId);
        setStoredUserId(visitedUserId);
      } else if (queryUserId) {
        sessionStorage.setItem(LAST_USER_ID_STORAGE_KEY, queryUserId);
        setStoredUserId(queryUserId);
      } else {
        setStoredUserId(sessionStorage.getItem(LAST_USER_ID_STORAGE_KEY));
      }
    } catch {
      setStoredUserId(visitedUserId ?? queryUserId ?? null);
    }
  }, [pathname, queryUserId]);

  const resolvedUserId = queryUserId || storedUserId;

  const items = useMemo<Crumb[]>(() => {
    const segments = pathname.split("/").filter(Boolean);
    const normalizedHome = homeUrl.replace(/\/$/, "") || "/";
    const profilePrefix = normalizedHome === "/" ? "" : normalizedHome;

    if (pathname === normalizedHome) {
      return [
        {
          path: normalizedHome,
          label: homeLabel,
          href: normalizedHome,
          isLast: true,
          isLink: false,
        },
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

    let currentPath = profilePrefix;

    for (let i = 0; i < segmentsToRender.length; i++) {
      const segment = segmentsToRender[i];
      const prevSegment = i > 0 ? segmentsToRender[i - 1] : undefined;
      currentPath += `/${segment}`;
      const segmentPath = currentPath; // путь без id
      const next = segmentsToRender[i + 1];

      // Склеиваем "сегмент + <id>" в одну крошку, только если next — именно id, а не дочерний роут вроде completed_project
      if (
        DYNAMIC_SEGMENTS.has(segment) &&
        next !== undefined &&
        !isKnownStaticSegment(next)
      ) {
        currentPath += `/${next}`;
        i++;

        const isLast = i === segmentsToRender.length - 1;

        // Для /profile/edit_project/[id] добавляем ссылку на страницу проекта
        if (segment === "edit_project") {
          const projectPath = `${profilePrefix}/search/project/${next}`;
          breadcrumbs.push({
            path: projectPath,
            label: labels[projectPath] || SEGMENT_LABELS.project,
            href: projectPath,
            isLast: false,
            isLink: true,
          });
        }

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

      if (segment === "user") {
        const userHref = resolvedUserId
          ? `${segmentPath}/${resolvedUserId}`
          : "";
        breadcrumbs.push({
          path: segmentPath,
          label: labels[segmentPath] || SEGMENT_LABELS.user,
          href: userHref || segmentPath,
          isLast,
          isLink: !isLast && Boolean(userHref),
        });
        continue;
      }

      if (
        (prevSegment === "articles" ||
          prevSegment === "ideas" ||
          prevSegment === "votes") &&
        !isKnownStaticSegment(segment)
      ) {
        const defaultLabel =
          prevSegment === "articles"
            ? "Статья"
            : prevSegment === "ideas"
              ? "Идея"
              : "Заявка";
        breadcrumbs.push({
          path: segmentPath,
          label: labels[segmentPath] || defaultLabel,
          href: segmentPath,
          isLast,
          isLink: !isLast,
        });
        continue;
      }

      breadcrumbs.push({
        path: segmentPath,
        label: labels[segmentPath] || formatSegment(segment),
        href: segmentPath,
        isLast,
        isLink:
          !isLast && !DYNAMIC_SEGMENTS.has(segment) && !isIdSegment(segment),
      });
    }

    return breadcrumbs;
  }, [pathname, homeUrl, homeLabel, labels, resolvedUserId]);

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
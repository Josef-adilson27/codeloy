// components/ui/Breadcrumbs.tsx
"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FiChevronRight } from "react-icons/fi";

const SEGMENT_LABELS: Record<string, string> = {
  profile: "Профиль",
  account: "Аккаунт",
  search: "Поиск",
  user: "Пользователь",
  project: "Проект",
  projects: "Проекты",
  personal_projects: "Личные проекты",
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
  teams: "Команды",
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
  "experience",
]);

/**
 * Корневые разделы (сайдбар / верхнеуровневые хабы), с которых начинается новая цепочка переходов.
 */
const HUB_ROUTES = new Set([
  "/profile/account",
  "/profile/dashboard",
  "/profile/search",
  "/profile/chat",
  "/profile/teams",
  "/profile/ratings",
  "/profile/polygon",
  "/profile/votes",
  "/profile/ideas",
  "/profile/articles",
  "/profile/join_requests",
  "/profile/marks",
  "/profile/employer_vacancies",
  "/profile/vacancies_list",
  "/profile/search_employer_project",
  "/profile/create_project",
  "/profile/create_employer_project",
  "/profile/projects",
]);

const EMPTY_LABELS: Record<string, string> = {};
const LAST_USER_ID_STORAGE_KEY = "breadcrumbs:lastUserId";
const TRAIL_STORAGE_KEY = "breadcrumbs:routeTrail";

export interface TrailEntry {
  key: string;
  href: string;
  label: string;
  isLink?: boolean;
}

interface TrailStore {
  keys: Set<string>;
  entries: Record<string, TrailEntry>;
}

const EMPTY_TRAIL_STORE = (): TrailStore => ({
  keys: new Set<string>(),
  entries: {},
});

const ID_PATTERN =
  /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9]{20,})$/i;
const isIdSegment = (segment: string) => ID_PATTERN.test(segment);

const isKnownStaticSegment = (segment?: string) =>
  Boolean(segment && (segment in SEGMENT_LABELS || DYNAMIC_SEGMENTS.has(segment)));

const isResetRoute = (normalizedPath: string, normalizedHome: string) =>
  normalizedPath === "/" ||
  normalizedPath === "/profile" ||
  normalizedPath === normalizedHome;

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

const isValidTrailEntry = (item: unknown): item is TrailEntry =>
  Boolean(item) &&
  typeof item === "object" &&
  typeof (item as TrailEntry).key === "string" &&
  typeof (item as TrailEntry).href === "string" &&
  typeof (item as TrailEntry).label === "string";

export const clearBreadcrumbsTrail = () => {
  try {
    sessionStorage.removeItem(TRAIL_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
};

const readStoredTrail = (): TrailStore => {
  try {
    const raw = sessionStorage.getItem(TRAIL_STORAGE_KEY);
    if (!raw) return EMPTY_TRAIL_STORE();
    const parsed = JSON.parse(raw) as unknown;

    // Обратная совместимость со старым форматом массива
    if (Array.isArray(parsed)) {
      const keys = new Set<string>();
      const entries: Record<string, TrailEntry> = {};
      for (const item of parsed) {
        if (isValidTrailEntry(item)) {
          keys.add(item.key);
          entries[item.key] = item;
        }
      }
      return { keys, entries };
    }

    if (
      parsed &&
      typeof parsed === "object" &&
      Array.isArray((parsed as { keys?: unknown }).keys) &&
      typeof (parsed as { entries?: unknown }).entries === "object" &&
      (parsed as { entries?: unknown }).entries !== null
    ) {
      const rawKeys = (parsed as { keys: unknown[] }).keys;
      const rawEntries = (parsed as { entries: Record<string, unknown> })
        .entries;
      const keys = new Set<string>();
      const entries: Record<string, TrailEntry> = {};

      for (const rawKey of rawKeys) {
        if (typeof rawKey !== "string") continue;
        const entry = rawEntries[rawKey];
        if (isValidTrailEntry(entry)) {
          keys.add(rawKey);
          entries[rawKey] = entry;
        }
      }
      return { keys, entries };
    }

    return EMPTY_TRAIL_STORE();
  } catch {
    return EMPTY_TRAIL_STORE();
  }
};

const saveStoredTrail = (store: TrailStore) => {
  try {
    if (store.keys.size === 0) {
      sessionStorage.removeItem(TRAIL_STORAGE_KEY);
    } else {
      sessionStorage.setItem(
        TRAIL_STORAGE_KEY,
        JSON.stringify({
          keys: Array.from(store.keys),
          entries: store.entries,
        }),
      );
    }
  } catch {
    // ignore storage errors
  }
};

export const seedBreadcrumbsOrigin = (entry: TrailEntry) => {
  saveStoredTrail({
    keys: new Set([entry.key]),
    entries: { [entry.key]: entry },
  });
};

const buildStructuralCrumbs = ({
  pathname,
  homeUrl,
  homeLabel,
  labels,
  resolvedUserId,
}: {
  pathname: string;
  homeUrl: string;
  homeLabel: string;
  labels: Record<string, string>;
  resolvedUserId: string | null;
}): Crumb[] => {
  const segments = pathname.split("/").filter(Boolean);
  const normalizedHome = homeUrl.replace(/\/$/, "") || "/";
  const profilePrefix = normalizedHome === "/" ? "" : normalizedHome;

  if (pathname === normalizedHome || pathname === "/") {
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
        prevSegment === "votes" ||
        prevSegment === "teams" ||
        prevSegment === "personal_projects") &&
      !isKnownStaticSegment(segment)
    ) {
      const defaultLabel =
        prevSegment === "articles"
          ? "Статья"
          : prevSegment === "ideas"
            ? "Идея"
            : prevSegment === "teams"
              ? "Команда"
              : prevSegment === "personal_projects"
                ? "Проект"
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
};

const computeNextTrailStore = ({
  existingStore,
  normalizedPath,
  currentHref,
  normalizedHome,
  structuralCrumbs,
}: {
  existingStore: TrailStore;
  normalizedPath: string;
  currentHref: string;
  normalizedHome: string;
  structuralCrumbs: Crumb[];
}): TrailStore => {
  // На корневых роутах (/ или /profile) полностью сбрасываем Set маршрутов
  if (isResetRoute(normalizedPath, normalizedHome)) {
    return EMPTY_TRAIL_STORE();
  }

  const currentLeafLabel =
    structuralCrumbs[structuralCrumbs.length - 1]?.label ??
    formatSegment(normalizedPath.split("/").pop() || "");

  const currentEntry: TrailEntry = {
    key: normalizedPath,
    href: currentHref,
    label: currentLeafLabel,
    isLink: true,
  };

  // Верхнеуровневый хаб (/profile/account, /profile/articles, /profile/search и т.д.)
  // начинает новую цепочку в Set, сохраняя точный href (включая ?tab=...)
  if (HUB_ROUTES.has(normalizedPath)) {
    return {
      keys: new Set([normalizedPath]),
      entries: { [normalizedPath]: currentEntry },
    };
  }

  // Возврат к уже сохранённому в Set ключу: обрезаем все последующие роуты и обновляем его запись
  if (existingStore.keys.has(normalizedPath)) {
    const nextKeys = new Set<string>();
    const nextEntries: Record<string, TrailEntry> = {};

    for (const key of existingStore.keys) {
      nextKeys.add(key);
      if (key === normalizedPath) {
        nextEntries[key] = currentEntry;
        break;
      }
      if (existingStore.entries[key]) {
        nextEntries[key] = existingStore.entries[key];
      }
    }

    return { keys: nextKeys, entries: nextEntries };
  }

  // Добавляем новый роут в текущий Set, привязывая запись к его ключу
  if (existingStore.keys.size > 0) {
    const nextKeys = new Set(existingStore.keys);
    nextKeys.add(normalizedPath);
    return {
      keys: nextKeys,
      entries: {
        ...existingStore.entries,
        [normalizedPath]: currentEntry,
      },
    };
  }

  // Прямой переход по URL с пустым Set: засеиваем цепочку из структурных крошек
  const seededKeys = new Set<string>();
  const seededEntries: Record<string, TrailEntry> = {};

  for (const crumb of structuralCrumbs.slice(1)) {
    if (!seededKeys.has(crumb.path)) {
      seededKeys.add(crumb.path);
      seededEntries[crumb.path] = {
        key: crumb.path,
        href: crumb.path === normalizedPath ? currentHref : crumb.href,
        label: crumb.label,
        isLink: crumb.path === normalizedPath ? true : crumb.isLink,
      };
    }
  }

  return { keys: seededKeys, entries: seededEntries };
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
  const querySearch = searchParams.toString();
  const [storedUserId, setStoredUserId] = useState<string | null>(null);
  const [trailStore, setTrailStore] = useState<TrailStore>(EMPTY_TRAIL_STORE);
  const [hasMounted, setHasMounted] = useState(false);

  const normalizedHome = useMemo(
    () => homeUrl.replace(/\/$/, "") || "/",
    [homeUrl],
  );

  const syncRouteTrail = useCallback(() => {
    const currentPath =
      typeof window !== "undefined" ? window.location.pathname : pathname;
    const currentSearch =
      typeof window !== "undefined"
        ? window.location.search
        : querySearch
          ? `?${querySearch}`
          : "";
    const normalizedPath = currentPath.replace(/\/$/, "") || "/";
    const currentHref = `${normalizedPath}${currentSearch}`;

    const visitMatch = normalizedPath.match(/^\/profile\/search\/user\/([^/]+)$/);
    const visitedUserId =
      visitMatch && visitMatch[1] !== "completed_project"
        ? visitMatch[1]
        : null;

    let nextResolvedUserId = queryUserId;
    try {
      if (visitedUserId) {
        sessionStorage.setItem(LAST_USER_ID_STORAGE_KEY, visitedUserId);
        nextResolvedUserId = visitedUserId;
        setStoredUserId(visitedUserId);
      } else if (queryUserId) {
        sessionStorage.setItem(LAST_USER_ID_STORAGE_KEY, queryUserId);
        setStoredUserId(queryUserId);
      } else {
        const saved = sessionStorage.getItem(LAST_USER_ID_STORAGE_KEY);
        nextResolvedUserId = saved;
        setStoredUserId(saved);
      }
    } catch {
      nextResolvedUserId = visitedUserId ?? queryUserId ?? null;
      setStoredUserId(nextResolvedUserId);
    }

    const structuralCrumbs = buildStructuralCrumbs({
      pathname: normalizedPath,
      homeUrl: normalizedHome,
      homeLabel,
      labels,
      resolvedUserId: nextResolvedUserId,
    });

    const nextStore = computeNextTrailStore({
      existingStore: readStoredTrail(),
      normalizedPath,
      currentHref,
      normalizedHome,
      structuralCrumbs,
    });

    saveStoredTrail(nextStore);
    setTrailStore(nextStore);
    setHasMounted(true);
  }, [pathname, querySearch, queryUserId, normalizedHome, homeLabel, labels]);

  useEffect(() => {
    syncRouteTrail();
    window.addEventListener("breadcrumbs:origin-sync", syncRouteTrail);
    window.addEventListener("popstate", syncRouteTrail);
    return () => {
      window.removeEventListener("breadcrumbs:origin-sync", syncRouteTrail);
      window.removeEventListener("popstate", syncRouteTrail);
    };
  }, [syncRouteTrail]);

  const resolvedUserId = queryUserId || storedUserId;

  const items = useMemo<Crumb[]>(() => {
    const normalizedPath = pathname.replace(/\/$/, "") || "/";

    if (isResetRoute(normalizedPath, normalizedHome)) {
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

    const structuralCrumbs = buildStructuralCrumbs({
      pathname: normalizedPath,
      homeUrl: normalizedHome,
      homeLabel,
      labels,
      resolvedUserId,
    });

    if (!hasMounted) {
      return structuralCrumbs;
    }

    const currentHref = querySearch
      ? `${normalizedPath}?${querySearch}`
      : normalizedPath;

    const orderedKeys = Array.from(trailStore.keys);
    const activeStore =
      orderedKeys.length > 0 &&
      orderedKeys[orderedKeys.length - 1] === normalizedPath
        ? trailStore
        : computeNextTrailStore({
            existingStore: trailStore,
            normalizedPath,
            currentHref,
            normalizedHome,
            structuralCrumbs,
          });

    const activeKeys = Array.from(activeStore.keys);
    if (activeKeys.length > 0) {
      const breadcrumbs: Crumb[] = [
        {
          path: normalizedHome,
          label: homeLabel,
          href: normalizedHome,
          isLast: false,
          isLink: true,
        },
      ];

      activeKeys.forEach((key, index) => {
        const entry = activeStore.entries[key];
        if (!entry) return;

        const isLast = index === activeKeys.length - 1;
        const segments = entry.key.split("/").filter(Boolean);
        const lastSegment = segments[segments.length - 1] ?? "";
        const isNonClickableContainer =
          entry.isLink === false || DYNAMIC_SEGMENTS.has(lastSegment);

        breadcrumbs.push({
          path: entry.key,
          label: entry.label,
          href: entry.href,
          isLast,
          isLink: !isLast && !isNonClickableContainer,
        });
      });

      return breadcrumbs;
    }

    return structuralCrumbs;
  }, [
    pathname,
    querySearch,
    normalizedHome,
    homeLabel,
    labels,
    resolvedUserId,
    hasMounted,
    trailStore,
  ]);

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
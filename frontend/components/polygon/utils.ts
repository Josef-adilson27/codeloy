// lib/courses-data.ts
import { User } from "@/types/user";
import { IconType } from "react-icons";
import { FiCpu, FiDatabase, FiGlobe } from "react-icons/fi";
import {
  SiReact,
  SiAngular,
  SiTypescript,
  SiNodedotjs,
  SiDocker,
  SiGit,
} from "react-icons/si";

export type TopicType = "video" | "reading" | "exercise";
export type CourseLevel = "beginner" | "intermediate" | "advanced";

export interface Topic {
  id: string;
  title: string;
  themes: string[];
  description: string;
  type: TopicType;
}

export interface Course {
  id: string;
  slug: string;
  interviewer:  Pick<User,"id"|"avatar"|"role"|"name">;
  title: string;
  tagline: string;
  description: string;
  icon: IconType;
  type: "golden" | "usual"; // tailwind color, напр. "cyan"
  level: CourseLevel;
  studentsCount: number;
  topics: Topic[];
  completed?: boolean;
}

export const levelLabels: Record<CourseLevel, string> = {
  beginner: "начальный",
  intermediate: "средний",
  advanced: "продвинутый",
};

// export const courses: Course[] = [
//   {
//     id: "2",
//     slug: "react",
//     title: "React",
//     tagline: "Компоненты, хуки и то, что происходит между рендерами",
//     description:
//       "От основ JSX до кастомных хуков, мемоизации и понимания реального цикла рендеринга.",
//     icon: SiReact,
//     type: "usual",
//     level: "intermediate",
//     studentsCount: 3420,
//     topics: [
//       {
//         id: "t1",
//         title: "JSX и компоненты",
//         description: "Функциональные компоненты и композиция",
//         type: "video",
//         duration: "20 мин",
//         completed: true,
//       },
//       {
//         id: "t2",
//         title: "useState и useEffect",
//         description: "Состояние и побочные эффекты",
//         type: "video",
//         duration: "26 мин",
//         completed: true,
//       },
//       {
//         id: "t3",
//         title: "React Hooks: useMemo и useCallback",
//         description: "Мемоизация значений и функций",
//         type: "reading",
//         duration: "16 мин",
//       },
//       {
//         id: "t4",
//         title: "Кастомные хуки",
//         description: "Выносим переиспользуемую логику",
//         type: "exercise",
//         duration: "35 мин",
//       },
//       {
//         id: "t5",
//         title: "React.memo и оптимизация рендеров",
//         description: "Когда мемоизация реально нужна, а когда нет",
//         type: "video",
//         duration: "22 мин",
//       },
//       {
//         id: "t6",
//         title: "Практика: рефакторинг медленного списка",
//         description: "Находим и чиним лишние ре-рендеры",
//         type: "exercise",
//         duration: "40 мин",
//       },
//     ],
//   },
//   {
//     id: "3",
//     slug: "angular",
//     title: "Angular",
//     tagline: "Фреймворк для тех, кто любит структуру",
//     description:
//       "Модули, компоненты, сервисы, RxJS и dependency injection в связке с реальными приложениями.",
//     icon: SiAngular,
//     type: "usual",
//     level: "intermediate",
//     studentsCount: 1150,
//     topics: [
//       {
//         id: "t1",
//         title: "Компоненты и модули",
//         description: "Структура Angular-приложения",
//         type: "video",
//         duration: "22 мин",
//         completed: true,
//       },
//       {
//         id: "t2",
//         title: "Dependency Injection",
//         description: "Сервисы и провайдеры",
//         type: "reading",
//         duration: "18 мин",
//       },
//       {
//         id: "t3",
//         title: "RxJS основы",
//         description: "Observable, операторы, подписки",
//         type: "video",
//         duration: "30 мин",
//       },
//       {
//         id: "t4",
//         title: "Практика: форма с валидацией",
//         description: "Reactive Forms в деле",
//         type: "exercise",
//         duration: "35 мин",
//       },
//     ],
//   },
//   {
//     id: "4",
//     slug: "typescript",
//     title: "TypeScript",
//     tagline: "Типы, которые ловят баги до рантайма",
//     description:
//       "От базовой типизации до дженериков, условных типов и настройки строгого tsconfig.",
//     icon: SiTypescript,
//     type: "usual",
//     level: "beginner",
//     studentsCount: 2890,
//     topics: [
//       {
//         id: "t1",
//         title: "Базовые типы и интерфейсы",
//         description: "Type vs Interface",
//         type: "video",
//         duration: "16 мин",
//         completed: true,
//       },
//       {
//         id: "t2",
//         title: "Дженерики",
//         description: "Переиспользуемые типы",
//         type: "reading",
//         duration: "20 мин",
//       },
//       {
//         id: "t3",
//         title: "Условные и Utility-типы",
//         description: "Partial, Pick, Omit и собственные условия",
//         type: "video",
//         duration: "24 мин",
//       },
//       {
//         id: "t4",
//         title: "Практика: типизация API-клиента",
//         description: "Строгие типы для реального запроса",
//         type: "exercise",
//         duration: "30 мин",
//       },
//     ],
//   },
//   {
//     id: "5",
//     slug: "nodejs",
//     title: "Node.js",
//     tagline: "JavaScript за пределами браузера",
//     description:
//       "Event loop, файловая система, работа с потоками и построение серверного API.",
//     icon: SiNodedotjs,
//     type: "usual",
//     level: "intermediate",

//     studentsCount: 1960,
//     topics: [
//       {
//         id: "t1",
//         title: "Event Loop",
//         description: "Как Node обрабатывает асинхронность",
//         type: "video",
//         duration: "25 мин",
//       },
//       {
//         id: "t2",
//         title: "Файловая система и потоки",
//         description: "fs, streams, буферы",
//         type: "reading",
//         duration: "18 мин",
//       },
//       {
//         id: "t3",
//         title: "Практика: REST API на Express",
//         description: "Строим API с нуля",
//         type: "exercise",
//         duration: "45 мин",
//       },
//     ],
//   },
//   {
//     id: "6",
//     slug: "docker",
//     title: "Docker & DevOps",
//     tagline: "Один и тот же результат — на любой машине",
//     description:
//       "Контейнеризация приложений, Docker Compose, основы CI/CD пайплайнов.",
//     icon: SiDocker,
//     type: "usual",
//     level: "advanced",
//     studentsCount: 870,
//     topics: [
//       {
//         id: "t1",
//         title: "Образы и контейнеры",
//         description: "Dockerfile, слои, кэширование сборки",
//         type: "video",
//         duration: "28 мин",
//       },
//       {
//         id: "t2",
//         title: "Docker Compose",
//         description: "Многоконтейнерные приложения",
//         type: "reading",
//         duration: "20 мин",
//       },
//       {
//         id: "t3",
//         title: "Практика: контейнеризация Next.js-приложения",
//         description: "От Dockerfile до рабочего контейнера",
//         type: "exercise",
//         duration: "40 мин",
//       },
//     ],
//   },
// ];

export const goldenCourses: Course[] = [
  {
    id: "1",
    slug: "http",
    title: "HTTP & Networking",
    interviewer:{
      name:"max",
      role:"MENTOR",
      "avatar":"edf",
      id:"43"
    },
    tagline: "Как на самом деле общаются браузер и сервер",
    description:
      "Протокол HTTP, заголовки, коды состояния, кэширование, HTTPS и то, что происходит между запросом и ответом.",
    icon: FiGlobe,
    type: "golden",
    level: "beginner",
    studentsCount: 1280,
    topics: [
      {
        id: "1-1",
        title: "Основы сетей",
        themes: [
          "Модели OSI и TCP/IP",
          "IP-адресация (IPv4/IPv6), подсети и NAT",
          "Протоколы TCP и UDP: рукопожатие и порты",
          "Система доменных имен (DNS): резолвинг и типы записей",
        ],
        description:
          "Фундамент: как компьютеры находят друг друга в сети и как передаются данные.",
        type: "reading",
      },
      {
        id: "1-2",
        title: "Введение в HTTP",
        themes: [
          "Модель «Запрос-Ответ»",
          "URL, URI, URN — разбираемся в терминах",
          "Структура HTTP-сообщения: стартовая строка, заголовки, тело",
          "Инструменты: curl, Chrome DevTools (Network)",
        ],
        description: "Учимся видеть и читать сырые HTTP-запросы и ответы.",
        type: "reading",
      },
      {
        id: "1-3",
        title: "Методы и коды ответов",
        themes: [
          "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS",
          "Идемпотентность и безопасность методов",
          "Коды 2xx, 3xx, 4xx, 5xx: как читать ответ сервера",
          "Атака IDOR: когда метод и URL выдают чужие данные",
        ],
        description:
          "Язык общения с сервером: что мы просим и что получаем в ответ.",
        type: "reading",
      },
      {
        id: "1-4",
        title: "Заголовки и Content Negotiation",
        themes: [
          "Accept, Content-Type, Accept-Language",
          "Заголовки аутентификации и cookies",
          "Host Header Injection: когда сервер доверяет заголовку Host",
          "Практика: управление заголовками через fetch и curl",
        ],
        description:
          "Заголовки — это метаданные, которые управляют поведением клиента и сервера.",
        type: "exercise",
      },
    ],
  },
  {
    id: "7",
    slug: "browser-engines",
    title: "Web-движки (Браузеры)",
    tagline: "Что происходит внутри, пока грузится страница",
    description:
      "Как браузер парсит HTML и CSS, строит DOM и CSSOM, считает layout и рендерит пиксели на экран.",
    icon: FiCpu,
    type: "golden",
    level: "advanced",
    studentsCount: 640,
    topics: [],
        interviewer:{
      name:"max",
      role:"MENTOR",
      "avatar":"edf",
      id:"43"
    },
  },
  {
    id: "8",
    slug: "sql",
    title: "Базы данных (SQL)",
    tagline: "Язык, на котором говорят все данные",
    description:
      "Реляционная модель, JOIN'ы, индексы, транзакции и то, почему медленный запрос — это почти всегда план выполнения.",
    icon: FiDatabase,
    type: "golden",
    level: "intermediate",
    studentsCount: 2140,
    topics: [],
        interviewer:{
      name:"max",
      role:"MENTOR",
      "avatar":"edf",
      id:"43"
    },
  },
  {
    id: "9",
    slug: "git-workflow",
    title: "Git & Workflow",
    tagline: "Версионирование — не только commit и push",
    description:
      "Ветвление, rebase vs merge, разрешение конфликтов и командные процессы работы с репозиторием.",
    icon: SiGit,
    type: "golden",
    level: "beginner",
    studentsCount: 3980,
    topics: [],
        interviewer:{
      name:"max",
      role:"MENTOR",
      "avatar":"edf",
      id:"43"
    },
  },
];

export const getCourseBySlug = (slug: string) =>
  [...goldenCourses].find((c) => c.slug === slug);

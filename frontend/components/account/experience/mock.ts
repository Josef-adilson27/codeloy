import { UserExperienceType } from "./types";

// mocks/experience.mock.ts
export const mockExperiences: UserExperienceType[] = [
  // ============ ТЕКУЩИЕ ============
  {
    id: "exp-1",
    companyName: "Яндекс",
    companyUrl: "https://yandex.ru",
    companyLogo: "",
    position: "Senior Frontend Developer",
    location: "Москва",
    startDate: "2024-03-01T00:00:00.000Z",
    endDate: undefined,
    isCurrent: true,
    description:
      "Развиваю дизайн-систему и отвечаю за производительность главной страницы сервиса. Внедрил виртуализацию списков и сократил время до интерактивности на 35%. Менторю двух джунов.",
    techStack: ["React", "TypeScript", "Next.js", "Storybook"],
  },
  {
    id: "exp-2",
    companyName: "TeamUp Dev",
    companyUrl: "https://teamup.dev",
    companyLogo: "",
    position: "Founder / Fullstack Developer",
    location: "Удалённо",
    startDate: "2025-06-15T00:00:00.000Z",
    endDate: undefined,
    isCurrent: true,
    description:
      "Разрабатываю платформу для практики и карьерного роста в IT: чаты в реальном времени, доска задач, система отзывов.",
    techStack: ["NestJS", "PostgreSQL", "Prisma", "Next.js", "SSE"],
  },

  // ============ ПРОШЛЫЕ ============
  {
    id: "exp-3",
    companyName: "Тинькофф",
    companyUrl: "https://tinkoff.ru",
    companyLogo: "",
    position: "Frontend Developer",
    location: "Москва",
    startDate: "2022-01-10T00:00:00.000Z",
    endDate: "2024-02-28T00:00:00.000Z",
    isCurrent: false,
    description:
      "Работал над личным кабинетом и платёжными формами. Перевёл часть проекта с JavaScript на TypeScript и настроил автотесты на Playwright.",
    techStack: ["React", "Redux", "TypeScript", "Playwright"],
  },
  {
    id: "exp-4",
    companyName: "Ozon",
    companyUrl: "https://ozon.ru",
    companyLogo: "",
    position: "Middle Frontend Developer",
    location: "Санкт-Петербург",
    startDate: "2020-09-01T00:00:00.000Z",
    endDate: "2021-12-20T00:00:00.000Z",
    isCurrent: false,
    description: "Верстка и разработка карточки товара и корзины.",
    techStack: ["Vue", "Vuex", "SCSS"],
  },
  {
    id: "exp-5",
    companyName: "Студия «Пиксель»",
    companyUrl: "",
    companyLogo: "",
    position: "Junior Web Developer",
    location: "Казань",
    startDate: "2019-04-01T00:00:00.000Z",
    endDate: "2020-08-31T00:00:00.000Z",
    isCurrent: false,
    description: "",
    techStack: ["HTML", "CSS", "JavaScript", "jQuery"],
  },
  {
    // Пересекается по датам с предыдущей записью — стаж не должен удвоиться
    id: "exp-6",
    companyName: "Фриланс",
    companyUrl: "",
    companyLogo: "",
    position: "Web Developer",
    location: "",
    startDate: "2018-06-01T00:00:00.000Z",
    endDate: "2019-09-30T00:00:00.000Z",
    isCurrent: false,
    description: "Сайты-визитки и интернет-магазины для малого бизнеса.",
    techStack: ["WordPress", "PHP", "MySQL"],
  },
];
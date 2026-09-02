// mocks/developer-projects.ts
import { DeveloperProjectsDetails, User } from "@/types/user";

// ============================================
// МОКОВЫЕ ОТЗЫВЫ
// ============================================

const MOCK_REVIEW = {
  id: "23423",
  mark: 5,
  content:
    "Отличная работа! Код чистый, документация полная. Отлично справился с задачей.",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=teamlead",
  name: "Алексей Смирнов",
  role: "Тимлид",
  rating: 4.9,
};

// ============================================
// МОКОВЫЕ ПРОЕКТЫ РАЗРАБОТЧИКА
// ============================================

export const MOCK_DEVELOPER_PROJECTS: DeveloperProjectsDetails[] = [
  {
    // Проект 1: TaskFlow
    developer_ProjectId: 1,
    developer_ProjectName: "TaskFlow — Управление задачами",
    developer_ProjectDescpription:
      "Веб-приложение для управления задачами с поддержкой командной работы, Agile-досками и аналитикой производительности. Разработал фронтенд часть и интегрировал с бэкендом.",
    developer_Projectlevel: "MIDDLE",
    developer_ProjectStatus: "completed",
    developer_TeamSize: 6,
    developer_GithubRepo: "https://github.com/team/taskflow",

    developer_CreatedAt: "2024-01-15T10:00:00Z",
    developer_CompletedAt: "2024-04-15T18:00:00Z",

    developer_MentorReview: MOCK_REVIEW,
    developer_MentorMark: 4.8,
    developer_TeamleadReview: MOCK_REVIEW,
    developer_MyContribution:
      "Разработал систему авторизации, настроил CI/CD, создал компонент дашборда с аналитикой.",
    developer_TechStack: ["React", "TypeScript", "Node.js", "PostgreSQL"],

    developer_TotalPR: 24,
    developer_TasksCompleted: 12,
    developer_TaskCompletionPercentage: 92,
    developer_TasksTotal: 13,
    developer_CommitsCount: 87,
    developer_CommentsCount: 45,

    developer_CodeQualityScore: 4.7,
    developer_ProblemSolving: 4.5,
    developer_Communication: 4.8,
    developer_ProjectRaiting: 3,
    developer_Accomplishments: [
      "Разработал систему авторизации с JWT",
      "Настроил CI/CD через GitHub Actions",
      "Создал дашборд аналитики с Recharts",
      "Оптимизировал загрузку страниц на 40%",
    ],
    developer_TechStackUsed: [
      "React",
      "Redux Toolkit",
      "TypeScript",
      "Tailwind CSS",
    ],

    developer_ParticipatedInMeetings: 90,
    developer_HelpedOthersCount: 12,
    developer_AskedForHelpCount: 5,
  },
  {
    // Проект 2: EcoTrack
    developer_ProjectId: 2,
    developer_ProjectName: "EcoTrack — Мониторинг экологии",
    developer_ProjectDescpription:
      "Платформа для мониторинга экологических показателей. Разработал бэкенд API и интеграцию с внешними сервисами.",
    developer_Projectlevel: "SENIOR",
    developer_ProjectStatus: "completed",
    developer_TeamSize: 4,
    developer_GithubRepo: "https://github.com/team/ecotrack",

    developer_CreatedAt: "2024-02-01T10:00:00Z",
    developer_CompletedAt: "2024-06-15T18:00:00Z",

    developer_MentorReview: {
      id: "23423",
      mark: 4.5,
      content: "Хорошая архитектура, но были задержки с документацией.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=teamlead2",
      name: "Екатерина Петрова",
      role: "Тимлид",
      rating: 4.7,
    },
    developer_MentorMark: 4.5,
    developer_TeamleadReview: {
      id: "23423",
      mark: 4.5,
      content: "Хорошая архитектура, но были задержки с документацией.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=teamlead2",
      name: "Екатерина Петрова",
      role: "Тимлид",
      rating: 4.7,
    },
    developer_MyContribution:
      "Разработал бэкенд API на Node.js, интегрировал внешние сервисы погоды и экологии, создал систему уведомлений.",
    developer_TechStack: ["Node.js", "Express", "MongoDB", "Redis"],

    developer_TotalPR: 18,
    developer_TasksCompleted: 8,
    developer_TaskCompletionPercentage: 88,
    developer_TasksTotal: 9,
    developer_CommitsCount: 56,
    developer_CommentsCount: 32,
    developer_ProjectRaiting: 3,
    developer_CodeQualityScore: 4.3,
    developer_ProblemSolving: 4.7,
    developer_Communication: 4.2,

    developer_Accomplishments: [
      "Разработал REST API для управления экологическими данными",
      "Интегрировал внешние API погоды и экологии",
      "Создал систему уведомлений на WebSocket",
    ],
    developer_TechStackUsed: [
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "WebSocket",
    ],

    developer_ParticipatedInMeetings: 85,
    developer_HelpedOthersCount: 8,
    developer_AskedForHelpCount: 7,
  },
  {
    // Проект 3: SmartHome (активный)
    developer_ProjectId: 3,
    developer_ProjectName: "SmartHome — Умный дом",
    developer_ProjectDescpription:
      "Мобильное приложение для управления устройствами умного дома. Разрабатываю мобильный интерфейс и интеграцию с IoT устройствами.",
    developer_Projectlevel: "JUNIOR",
    developer_ProjectStatus: "active",
    developer_TeamSize: 3,
    developer_GithubRepo: "https://github.com/team/smarthome",

    developer_CreatedAt: "2024-05-01T10:00:00Z",
    developer_CompletedAt: undefined,
    developer_ProjectRaiting: 3,
    developer_MentorReview: {
      id: "23423",
      mark: 4.5,
      content: "Хорошая архитектура, но были задержки с документацией.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=teamlead2",
      name: "Екатерина Петрова",
      role: "Тимлид",
      rating: 4.7,
    },
    developer_MentorMark: 4.2,
    developer_TeamleadReview: {
      id: "23423",
      mark: 4.0,
      content: "Хороший прогресс, но нужно улучшить тестирование.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=teamlead3",
      name: "Андрей Лебедев",
      role: "Тимлид",
      rating: 4.5,
    },
    developer_MyContribution:
      "Разрабатываю мобильный интерфейс на React Native, интегрирую API управления устройствами.",
    developer_TechStack: ["React Native", "TypeScript", "Firebase"],

    developer_TotalPR: 9,
    developer_TasksCompleted: 6,
    developer_TaskCompletionPercentage: 75,
    developer_TasksTotal: 8,
    developer_CommitsCount: 34,
    developer_CommentsCount: 18,

    developer_CodeQualityScore: 4.0,
    developer_ProblemSolving: 4.2,
    developer_Communication: 4.5,

    developer_Accomplishments: [
      "Разработал экран управления устройствами",
      "Интегрировал Firebase для аутентификации",
      "Создал систему push-уведомлений",
    ],
    developer_TechStackUsed: ["React Native", "TypeScript", "Firebase"],

    developer_ParticipatedInMeetings: 95,
    developer_HelpedOthersCount: 5,
    developer_AskedForHelpCount: 8,
  },
];

// ============================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ДЛЯ МОКОВ
// ============================================

export const getMockDeveloperProjectById = (id: number) => {
  return MOCK_DEVELOPER_PROJECTS.find((p) => p.developer_ProjectId === id);
};

export const getMockCompletedDeveloperProjects = () => {
  return MOCK_DEVELOPER_PROJECTS.filter(
    (p) => p.developer_ProjectStatus === "completed",
  );
};

export const getMockActiveDeveloperProjects = () => {
  return MOCK_DEVELOPER_PROJECTS.filter(
    (p) => p.developer_ProjectStatus === "active",
  );
};

export const getMockPausedDeveloperProjects = () => {
  return MOCK_DEVELOPER_PROJECTS.filter(
    (p) => p.developer_ProjectStatus === "paused",
  );
};

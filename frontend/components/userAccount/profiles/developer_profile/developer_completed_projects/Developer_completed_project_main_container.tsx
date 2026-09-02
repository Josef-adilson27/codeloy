// components/developer/DeveloperProjectDetails.tsx
"use client";

import { useState } from "react";
import {
  FiGithub,
  FiStar,
  FiUsers,
  FiCheckCircle,
  FiClock,
  FiCalendar,
  FiGitPullRequest,
  FiCode,
  FiMessageCircle,
  FiAward,
  FiTrendingUp,
  FiUser,
  FiMail,
  FiMapPin,
  FiBriefcase,
  FiLink,
  FiExternalLink,
} from "react-icons/fi";
import { FaReact,  FaNodeJs, FaDocker, FaAws } from "react-icons/fa";
import {
  SiTypescript,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiNginx,
} from "react-icons/si";

type Reviewer = {
  id: string;
  name: string;
  avatar: string;
  role: "teamlead" | "mentor" | "developer";
  review: string;
  date: string;
};

export type DeveloperProjectsDetails = {
  // Данные проекта
  developer_ProjectId: number;
  developer_ProjectName: string;
  developer_ProjectDescpription: string;
  developer_ProjectLevel: string;
  developer_ProjectStatus: "active" | "completed" | "paused";
  developer_ProjectRaiting: number;
  developer_TeamSize: number;
  developer_GithubRepo: string;

  developer_CreatedAt: string;
  developer_CompletedAt?: string;

  developer_MentorReview: Reviewer;
  developer_MentorMark: number;
  developer_TeamleadReview: Reviewer;
  developer_MyContribution: string;
  developer_TechStack: string[];

  // Метрики
  developer_TotalPR: number;
  developer_TasksCompleted: number;
  developer_TaskCompletionPercentage: number;
  developer_TasksTotal: number;
  developer_CommitsCount: number;
  developer_CommentsCount: number;

  // Качественные метрики
  developer_CodeQualityScore: number;
  developer_ProblemSolving: number;
  developer_Communication: number;

  developer_Accomplishments: string[];
  developer_TechStackUsed: string[];
  developer_ParticipatedInMeetings: number;
  developer_HelpedOthersCount: number;
  developer_AskedForHelpCount: number;
};


export const MOCK_DEVELOPER_PROJECT: DeveloperProjectsDetails = {
  developer_ProjectId: 1,
  developer_ProjectName: "TaskFlow — Система управления задачами",
  developer_ProjectDescpription:
    "Веб-приложение для управления проектами и задачами с реальным временем. Платформа позволяет командам отслеживать прогресс, назначать задачи и вести совместную работу.",
  developer_ProjectLevel: "Middle",
  developer_ProjectStatus: "active",
  developer_ProjectRaiting: 4.8,
  developer_TeamSize: 6,
  developer_GithubRepo: "https://github.com/teamup/taskflow",

  developer_CreatedAt: "2024-10-15T10:00:00Z",
  developer_CompletedAt: undefined,

  developer_MentorReview: {
    id: "mentor_1",
    name: "Елена Смирнова",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=elena",
    role: "mentor",
    review:
      "Отличная работа! Анна показала глубокое понимание архитектуры и умение работать в команде. Особенно выделяется её подход к решению сложных задач.",
    date: "2024-12-01T14:30:00Z",
  },
  developer_MentorMark: 4.9,
  developer_TeamleadReview: {
    id: "teamlead_1",
    name: "Иван Петров",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    role: "teamlead",
    review:
      "Анна — один из лучших разработчиков в команде. Быстро влилась в проект, предложила несколько улучшений архитектуры.",
    date: "2024-11-28T16:00:00Z",
  },
  developer_MyContribution:
    "Разработал систему авторизации и управления пользователями, настроил CI/CD пайплайн, создал API для работы с задачами.",
  developer_TechStack: [
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Docker",
  ],

  developer_TotalPR: 24,
  developer_TasksCompleted: 18,
  developer_TaskCompletionPercentage: 85,
  developer_TasksTotal: 21,
  developer_CommitsCount: 156,
  developer_CommentsCount: 42,

  developer_CodeQualityScore: 4.7,
  developer_ProblemSolving: 4.9,
  developer_Communication: 4.5,

  developer_Accomplishments: [
    "Разработал систему авторизации с JWT и refresh токенами",
    "Настроил CI/CD пайплайн (GitHub Actions + Docker)",
    "Оптимизировал SQL-запросы, сократив время ответа API на 40%",
    "Создал компонентную библиотеку на React",
    "Внедрил WebSocket для обновлений в реальном времени",
  ],
  developer_TechStackUsed: [
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Docker",
  ],
  developer_ParticipatedInMeetings: 95,
  developer_HelpedOthersCount: 12,
  developer_AskedForHelpCount: 5,
};


// 1. Карточка статуса
const StatusBadge = ({ status }: { status: string }) => {
  const statuses = {
    active: {
      label: "Активен",
      color: "bg-green-500/20 text-green-400 border-green-500/30",
    },
    completed: {
      label: "Завершен",
      color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    },
    paused: {
      label: "На паузе",
      color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    },
  };
  const current = statuses[status as keyof typeof statuses] || statuses.active;

  return (
    <span
      className={`px-3 py-1 rounded-full border text-sm font-medium ${current.color}`}
    >
      {current.label}
    </span>
  );
};

// 2. Метрическая карточка
const MetricCard = ({
  icon: Icon,
  label,
  value,
  subtext,
}: {
  icon: any;
  label: string;
  value: string | number;
  subtext?: string;
}) => (
  <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4 text-center hover:border-gray-600/50 transition">
    <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-1">
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </div>
    <div className="text-2xl font-bold text-white">{value}</div>
    {subtext && <div className="text-xs text-gray-500 mt-0.5">{subtext}</div>}
  </div>
);

// 3. Отзыв
const ReviewCard = ({ review, title }: { review: Reviewer; title: string }) => (
  <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4">
    <div className="flex items-start gap-3">
      <img
        src={review.avatar}
        alt={review.name}
        className="w-10 h-10 rounded-full"
      />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-medium text-sm">{review.name}</p>
            <p className="text-xs text-gray-500">{title}</p>
          </div>
        </div>
        <p className="text-gray-400 text-sm mt-2 italic">{review.review}</p>
        <p className="text-xs text-gray-500 mt-1">
          {new Date(review.date).toLocaleDateString("ru-RU")}
        </p>
      </div>
    </div>
  </div>
);

// 4. Технология
const TechBadge = ({ name }: { name: string }) => {
  const icons: Record<string, any> = {
    React: FaReact,
    TypeScript: SiTypescript,
    "Node.js": FaNodeJs,
    PostgreSQL: SiPostgresql,
    Redis: SiRedis,
    Docker: FaDocker,
    AWS: FaAws,
    MongoDB: SiMongodb,
    Nginx: SiNginx,
  };
  const Icon = icons[name] || FiCode;

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-800/50 border border-gray-700/30 rounded-full text-sm text-gray-300">
      <Icon className="w-3.5 h-3.5 text-blue-400" />
      {name}
    </span>
  );
};


export const DeveloperCompletedMainContainer= ({
  data = MOCK_DEVELOPER_PROJECT,
}: {
  data?: DeveloperProjectsDetails;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return "text-green-400";
    if (rating >= 3.5) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="space-y-6">
      {/* ============================================
      ЗАГОЛОВОК
      ============================================ */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
            {data.developer_ProjectName}
            <StatusBadge status={data.developer_ProjectStatus} />
          </h1>
          <p className="text-gray-400 mt-1">
            {data.developer_ProjectDescpription}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={data.developer_GithubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-lg text-sm text-gray-300 transition"
          >
            <FiGithub className="w-4 h-4" />
            GitHub
            <FiExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* ============================================
      ОСНОВНАЯ ИНФОРМАЦИЯ
      ============================================ */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard
          icon={FiUsers}
          label="Команда"
          value={data.developer_TeamSize}
          subtext="человек"
        />
        <MetricCard
          icon={FiStar}
          label="Рейтинг"
          value={data.developer_ProjectRaiting}
          subtext={`★ ${data.developer_ProjectLevel}`}
        />
        <MetricCard
          icon={FiCalendar}
          label="Начало"
          value={new Date(data.developer_CreatedAt).toLocaleDateString("ru-RU")}
        />
        <MetricCard
          icon={FiClock}
          label="Статус"
          value={
            data.developer_ProjectStatus === "active" ? "В работе" : "Завершен"
          }
        />
      </div>

      {/* ============================================
      ТЕХНОЛОГИИ
      ============================================ */}
      <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4">
        <h3 className="text-sm font-medium text-gray-400 mb-3">
          Технологии проекта
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.developer_TechStack.map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
        </div>
      </div>

      {/* ============================================
      ОТЗЫВЫ
      ============================================ */}
      <div className="grid md:grid-cols-2 gap-4">
        <ReviewCard
          review={data.developer_TeamleadReview}
          title="Отзыв тимлида"
        />
        <ReviewCard
          review={data.developer_MentorReview}
          title="Отзыв ментора"
        />
      </div>

      {/* ============================================
      МОЙ ВКЛАД
      ============================================ */}
      <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4">
        <h3 className="text-sm font-medium text-gray-400 mb-2">Мой вклад</h3>
        <p className="text-gray-300 text-sm">{data.developer_MyContribution}</p>
      </div>

      {/* ============================================
      ДОСТИЖЕНИЯ
      ============================================ */}
      <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4">
        <h3 className="text-sm font-medium text-gray-400 mb-3">
          Ключевые достижения
        </h3>
        <ul className="space-y-2">
          {data.developer_Accomplishments
            .slice(0, isExpanded ? undefined : 3)
            .map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-gray-300"
              >
                <span className="text-blue-400 mt-0.5">▸</span>
                {item}
              </li>
            ))}
        </ul>
        {data.developer_Accomplishments.length > 3 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm text-blue-400 hover:text-blue-300 transition mt-2"
          >
            {isExpanded
              ? "Скрыть"
              : `Показать еще ${data.developer_Accomplishments.length - 3}`}
          </button>
        )}
      </div>

      {/* ============================================
      МЕТРИКИ
      ============================================ */}
      <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4">
        <h3 className="text-sm font-medium text-gray-400 mb-3">
          Количественные метрики
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <MetricCard
            icon={FiCode}
            label="Коммиты"
            value={data.developer_CommitsCount}
          />
          <MetricCard
            icon={FiGitPullRequest}
            label="PR"
            value={data.developer_TotalPR}
          />
          <MetricCard
            icon={FiCheckCircle}
            label="Задач"
            value={data.developer_TasksCompleted}
          />
          <MetricCard
            icon={FiTrendingUp}
            label="Выполнено"
            value={`${data.developer_TaskCompletionPercentage}%`}
          />
        </div>
      </div>

      {/* ============================================
      КАЧЕСТВЕННЫЕ МЕТРИКИ
      ============================================ */}
      <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4">
        <h3 className="text-sm font-medium text-gray-400 mb-3">
          Качественные метрики
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Качество кода", value: data.developer_CodeQualityScore },
            { label: "Решение проблем", value: data.developer_ProblemSolving },
            { label: "Коммуникация", value: data.developer_Communication },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-2xl font-bold text-white">{item.value}</div>
              <div className="text-xs text-gray-500">/ 5</div>
              <div className="text-xs text-gray-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================
      ДОПОЛНИТЕЛЬНО
      ============================================ */}
      <div className="grid md:grid-cols-3 gap-3">
        <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-white">
            {data.developer_ParticipatedInMeetings}%
          </div>
          <div className="text-xs text-gray-400">Участие в встречах</div>
        </div>
        <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-white">
            {data.developer_HelpedOthersCount}
          </div>
          <div className="text-xs text-gray-400">Помог коллегам</div>
        </div>
        <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-white">
            {data.developer_AskedForHelpCount}
          </div>
          <div className="text-xs text-gray-400">Запросил помощь</div>
        </div>
      </div>
    </div>
  );
};

// components/teamlead/TeamleadProjectOverview.tsx
"use client";
import { useMemo } from "react";
import MetricCard from "./MetricCard";
import ProgressBar from "./ProgressBar";
import DashboardHeader from "./DashboardHeader";
import ProjectSwitchTabs from "./SwitchTabsts";
import { ActionButtons } from "./ActionButtons";
import { MetricsUtil } from "./MetricsUtil";
import { TeamSection } from "./teamsection/TeamSection";
import { PrimaryButton } from "../ui/PrimaryButton";
import Link from "next/link";
import { TeamleadLinksNav } from "./TeamleadLinksNav";
import {
  FiActivity,
  FiCheckCircle,
  FiGitPullRequest,
  FiPlusCircle,
  FiUsers,
} from "react-icons/fi";
import { useProjects } from "@/contexts/ProjectContext";

import { Taskboard } from "../task_board/TaskBoard";
import { Task } from "@/api/project/types";

export function DashboardTeamleadMainContainer() {
  const { projects, detailedProjects, activeProject } = useProjects();

  const metrics = useMemo(() => {
    const calculator = new MetricsUtil(activeProject);
    return calculator.getAll();
  }, [activeProject]);



  if (projects?.length == 0 || !activeProject) {
    return (
      <div className="w-full h-full flex flex-col gap-5 justify-center items-center py-20 ">
        <p className="text-gray-400 text-lg">
          У вас пока нет проектов. Но давайте начнем. Вас уже ждут...
        </p>
        <Link href="/profile/create_project">
          <PrimaryButton variant="success">
            <span>Создать новый проект</span>
          </PrimaryButton>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-5 ">
      <div className="flex   justify-between  max-sm:flex-col max-sm:gap-5 ">
        <ProjectSwitchTabs projects={projects} />
        <Link href="/profile/create_project" className="flex items-end">
          <PrimaryButton variant="primary">
            <FiPlusCircle className="w-4 h-4" />
            <p>Новый проект</p>
          </PrimaryButton>
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-5 card-primary">
        <DashboardHeader project={activeProject} />
        <ActionButtons project={activeProject} />
      </div>

      <div className="grid grid-cols-4 max-lg:grid-cols-2 max-[400px]:grid-cols-1 gap-4 max-sm:gap-2">
        <MetricCard
          icon={<FiUsers className="w-5 h-5" />}
          label="В команде"
          value={`${metrics.developers.length} разработчиков`}
          subtext={`+${metrics.mentors.length} ментор${metrics.mentors.length !== 1 ? "ов" : ""}`}
          color="primary"
        />
        <MetricCard
          icon={<FiCheckCircle className="w-5 h-5" />}
          label="Выполнено задач"
          value={`${metrics.completedTasks}/${metrics.totalTasks}`}
          subtext={`${Math.round(metrics.progress)}% завершено`}
          color="green"
        />
        <MetricCard
          icon={<FiGitPullRequest className="w-5 h-5" />}
          label="Pull Requests"
          value={`${metrics.mergedPRs} влито`}
          subtext={`${metrics.openPRs} открыто`}
          color="accent"
        />
        <MetricCard
          icon={<FiActivity className="w-5 h-5" />}
          label="Активность"
          value={`${metrics.reviewTasks} на ревью`}
          subtext={`${metrics.inProgressTasks} в работе`}
          color="yellow"
        />
      </div>
      <ProgressBar progress={activeProject.progress} project={activeProject} />
      {/* <QuickActions /> */}
      <TeamleadLinksNav activeProject={activeProject} />

      <Taskboard tasks={MOCK_TASKS} />

      <TeamSection />
    </div>
  );
}

export const MOCK_TASKS: Task[] = [
  // ============================================
  // BACKLOG (Ожидают)
  // ============================================
  {
    id: "task_001",
    title: "Разработать архитектуру микросервисов",
    description:
      "Спроектировать архитектуру с разделением на сервисы: auth, tasks, notifications",
    dueDate: new Date("2025-12-01"),
    commentsCount: 3,
    attachmentsCount: 2,
    link: "https://github.com/teamup/task-manager/issues/42",
    status: "backlog",
    area: "Backend",
    priority: "high",
    assignee: {
      id: "user_anna",
      name: "Анна Иванова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
    },
    type: "epic",
  },
  {
    id: "task_002",
    title: "Настроить CI/CD pipeline",
    description: "Настроить GitHub Actions для автоматической сборки и деплоя",
    dueDate: new Date("2025-06-15"),
    commentsCount: 1,
    attachmentsCount: 0,
    link: "https://github.com/teamup/task-manager/issues/15",
    status: "backlog",
    area: "CI/CD",
    priority: "medium",
    assignee: {
      id: "user_ivan",
      name: "Иван Петров",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    },
    type: "task",
  },
  {
    id: "task_003",
    title: "Исследовать AI-модели для рекомендаций",
    description:
      "Изучить существующие модели рекомендаций для задач и предложить решение",
    dueDate: new Date("2025-08-20"),
    commentsCount: 0,
    attachmentsCount: 1,
    link: "https://github.com/teamup/task-manager/issues/89",
    status: "backlog",
    area: "AI",
    priority: "low",
    assignee: {
      id: "user_maria",
      name: "Мария Смирнова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
    },
    type: "research",
  },

  // ============================================
  // TODO (К выполнению)
  // ============================================
  {
    id: "task_004",
    title: "Создать UI для доски задач",
    description:
      "Разработать React-компоненты для Kanban-доски (колонки, карточки, драг-н-дроп)",
    dueDate: new Date("2025-05-01"),
    commentsCount: 5,
    attachmentsCount: 3,
    link: "https://github.com/teamup/task-manager/issues/23",
    status: "todo",
    area: "Frontend",
    priority: "high",
    assignee: {
      id: "user_anna",
      name: "Анна Иванова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
    },
    type: "task",
  },
  {
    id: "task_005",
    title: "Настроить авторизацию через GitHub",
    description: "Интегрировать GitHub OAuth для входа пользователей",
    dueDate: new Date("2025-04-15"),
    commentsCount: 2,
    attachmentsCount: 0,
    link: "https://github.com/teamup/task-manager/issues/8",
    status: "todo",
    area: "Security",
    priority: "high",
    assignee: {
      id: "user_ivan",
      name: "Иван Петров",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    },
    type: "task",
  },
  {
    id: "task_006",
    title: "Создать мобильную версию",
    description:
      "Адаптировать интерфейс для мобильных устройств (responsive design)",
    dueDate: new Date("2025-06-01"),
    commentsCount: 0,
    attachmentsCount: 0,
    link: "https://github.com/teamup/task-manager/issues/56",
    status: "todo",
    area: "Mobile",
    priority: "medium",
    assignee: {
      id: "user_maria",
      name: "Мария Смирнова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
    },
    type: "task",
  },

  // ============================================
  // IN_PROGRESS (В работе)
  // ============================================
  {
    id: "task_007",
    title: "Разработать API для управления задачами",
    description: "Создать CRUD-эндпоинты для задач на NestJS с Prisma",
    dueDate: new Date("2025-04-10"),
    commentsCount: 8,
    attachmentsCount: 1,
    link: "https://github.com/teamup/task-manager/issues/12",
    status: "in_progress",
    area: "Backend",
    priority: "high",
    assignee: {
      id: "user_anna",
      name: "Анна Иванова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
    },
    type: "task",
  },
  {
    id: "task_008",
    title: "Настроить WebSocket для чата",
    description: "Реализовать Socket.io для обмена сообщениями внутри проекта",
    dueDate: new Date("2025-04-20"),
    commentsCount: 3,
    attachmentsCount: 2,
    link: "https://github.com/teamup/task-manager/issues/34",
    status: "in_progress",
    area: "Backend",
    priority: "medium",
    assignee: {
      id: "user_ivan",
      name: "Иван Петров",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    },
    type: "task",
  },
  {
    id: "task_009",
    title: "Интеграция с GitHub API",
    description: "Реализовать получение коммитов и PR через GitHub API",
    dueDate: new Date("2025-05-15"),
    commentsCount: 1,
    attachmentsCount: 0,
    link: "https://github.com/teamup/task-manager/issues/67",
    status: "in_progress",
    area: "DevOps",
    priority: "medium",
    assignee: {
      id: "user_maria",
      name: "Мария Смирнова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
    },
    type: "task",
  },

  // ============================================
  // REVIEW (На ревью)
  // ============================================
  {
    id: "task_010",
    title: "Рефакторинг auth-сервиса",
    description: "Переписать модуль аутентификации на Guards и JWT Strategy",
    dueDate: new Date("2025-04-05"),
    commentsCount: 6,
    attachmentsCount: 1,
    link: "https://github.com/teamup/task-manager/issues/5",
    status: "review",
    area: "Security",
    priority: "high",
    assignee: {
      id: "user_anna",
      name: "Анна Иванова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
    },
    type: "task",
  },
  {
    id: "task_011",
    title: "Настройка PostgreSQL индексов",
    description: "Оптимизировать запросы через добавление индексов в таблицы",
    dueDate: new Date("2025-04-08"),
    commentsCount: 2,
    attachmentsCount: 0,
    link: "https://github.com/teamup/task-manager/issues/28",
    status: "review",
    area: "Backend",
    priority: "medium",
    assignee: {
      id: "user_ivan",
      name: "Иван Петров",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    },
    type: "task",
  },

  // ============================================
  // COMPLETED (Завершено)
  // ============================================
  {
    id: "task_012",
    title: "Настроить Prisma ORM",
    description: "Настроить подключение к БД и создать первую модель User",
    dueDate: new Date("2025-03-01"),
    commentsCount: 4,
    attachmentsCount: 1,
    link: "https://github.com/teamup/task-manager/issues/1",
    status: "completed",
    area: "Backend",
    priority: "high",
    assignee: {
      id: "user_anna",
      name: "Анна Иванова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
    },
    type: "task",
  },
  {
    id: "task_013",
    title: "Создать landing page",
    description: "Разработать главную страницу платформы с дизайном",
    dueDate: new Date("2025-02-15"),
    commentsCount: 10,
    attachmentsCount: 3,
    link: "https://github.com/teamup/task-manager/issues/3",
    status: "completed",
    area: "Frontend",
    priority: "high",
    assignee: {
      id: "user_maria",
      name: "Мария Смирнова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
    },
    type: "task",
  },
  {
    id: "task_014",
    title: "Исследование архитектуры микросервисов",
    description: "Сравнить монолит и микросервисы для нашей платформы",
    dueDate: new Date("2025-01-20"),
    commentsCount: 5,
    attachmentsCount: 2,
    link: "https://github.com/teamup/task-manager/issues/2",
    status: "completed",
    area: "Backend",
    priority: "medium",
    assignee: {
      id: "user_ivan",
      name: "Иван Петров",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    },
    type: "research",
  },

  // ============================================
  // OVERDUE (Просрочено)
  // ============================================
  {
    id: "task_015",
    title: "Документация API",
    description: "Написать Swagger-документацию для всех эндпоинтов",
    dueDate: new Date("2025-03-20"),
    commentsCount: 0,
    attachmentsCount: 0,
    link: "https://github.com/teamup/task-manager/issues/45",
    status: "overdue",
    area: "Backend",
    priority: "medium",
    assignee: {
      id: "user_anna",
      name: "Анна Иванова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
    },
    type: "task",
  },
  {
    id: "task_016",
    title: "Настройка мониторинга",
    description:
      "Подключить Sentry и Prometheus для отслеживания ошибок и метрик",
    dueDate: new Date("2025-03-15"),
    commentsCount: 1,
    attachmentsCount: 0,
    link: "https://github.com/teamup/task-manager/issues/33",
    status: "overdue",
    area: "DevOps",
    priority: "high",
    assignee: {
      id: "user_ivan",
      name: "Иван Петров",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    },
    type: "task",
  },

  // ============================================
  // DEFERRED (Отложено)
  // ============================================
  {
    id: "task_017",
    title: "Миграция на GraphQL",
    description: "Рассмотреть переход с REST на GraphQL для гибкости API",
    dueDate: new Date("2025-09-01"),
    commentsCount: 2,
    attachmentsCount: 1,
    link: "https://github.com/teamup/task-manager/issues/78",
    status: "deferred",
    area: "Backend",
    priority: "low",
    assignee: {
      id: "user_maria",
      name: "Мария Смирнова",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
    },
    type: "research",
  },
  {
    id: "task_018",
    title: "Настройка Redis кэша",
    description: "Внедрить Redis для кэширования часто запрашиваемых данных",
    dueDate: new Date("2025-10-01"),
    commentsCount: 0,
    attachmentsCount: 0,
    link: "https://github.com/teamup/task-manager/issues/91",
    status: "deferred",
    area: "Backend",
    priority: "low",
    assignee: {
      id: "user_ivan",
      name: "Иван Петров",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    },
    type: "task",
  },
];

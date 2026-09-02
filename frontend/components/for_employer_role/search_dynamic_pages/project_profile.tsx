// app/project/[id]/page.tsx
"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { Project } from "@/types/project";
import { User } from "@/types/user";
import ProgressBar from "@/components/dashboards/ProgressBar";
import { TeamSection } from "@/components/dashboards/teamsection/TeamSection";
import { FiActivity, FiArrowLeft, FiBarChart, FiCalendar, FiCheck, FiClock, FiExternalLink, FiGitPullRequest, FiLink, FiStar, FiUsers } from "react-icons/fi";
import { LuListChecks } from "react-icons/lu";

// ============================================
// МОКОВЫЕ ДАННЫЕ
// ============================================
const MOCK_PROJECT = {
  id: "proj_1",
  name: "TaskFlow — система управления проектами",
  description:
    "Платформа для управления задачами и проектами в команде. Аналог Jira и Trello с расширенными возможностями для Agile-команд.",
  techStack: [
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Docker",
  ],
  status: "ACTIVE",
  level: "senior",
  rating: 4.8,
  maxTeamCount: 8,
  teamSize: 5,
  progress: 75,
  tasksTotal: 42,
  tasksCompleted: 32,
  githubUrl: "https://github.com/teamup/taskflow",
  liveUrl: "https://taskflow.teamup.dev",
  createdAt: "2025-01-15T10:00:00Z",
  updatedAt: "2025-06-13T15:30:00Z",
};

const MOCK_TEAM = [
  {
    id: "user_1",
    name: "Анна Иванова",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
    role: "TEAMLEAD",
    email: "anna@example.com",
    rating: 4.8,
    techStack: ["React", "TypeScript", "Node.js"],
  },
  {
    id: "user_2",
    name: "Иван Петров",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ivan",
    role: "DEVELOPER",
    email: "ivan@example.com",
    rating: 4.5,
    techStack: ["React", "Next.js", "Tailwind"],
  },
  {
    id: "user_3",
    name: "Мария Смирнова",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
    role: "DEVELOPER",
    email: "maria@example.com",
    rating: 4.3,
    techStack: ["Node.js", "Python", "PostgreSQL"],
  },
  {
    id: "user_4",
    name: "Дмитрий Козлов",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dmitry",
    role: "DEVELOPER",
    email: "dmitry@example.com",
    rating: 4.6,
    techStack: ["React", "TypeScript", "GraphQL"],
  },
  {
    id: "user_5",
    name: "Екатерина Новикова",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ekaterina",
    role: "DEVELOPER",
    email: "ekaterina@example.com",
    rating: 4.2,
    techStack: ["Vue", "JavaScript", "CSS"],
  },
];

const MOCK_MENTOR = {
  id: "mentor_1",
  name: "Сергей Михайлов",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sergey",
  role: "MENTOR",
  email: "sergey@example.com",
  rating: 4.9,
  techStack: ["React", "TypeScript", "Node.js", "AWS"],
  isOnline: true,
};

// ============================================
// КОМПОНЕНТЫ
// ============================================

// ----- ХЕДЕР ПРОЕКТА -----
const ProjectHeader = ({ project }: { project: Project }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      completed: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      paused: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
      archived: "text-gray-400 bg-gray-500/10 border-gray-500/20",
    };
    return colors[status as keyof typeof colors] || colors.active;
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      active: "Активен",
      completed: "Завершен",
      paused: "Приостановлен",
      archived: "Архивирован",
    };
    return labels[status as keyof typeof labels] || status;
  };

  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              {project.name}
            </h1>
            <span
              className={`px-3 py-1 text-sm rounded-full border ${getStatusColor(
                project.status,
              )}`}
            >
              {getStatusLabel(project.status)}
            </span>
            <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm rounded-full">
              {project.level}
            </span>
          </div>

          <p className="text-gray-400 text-sm mt-2 max-w-3xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 mt-3">
            {project.techStack.split(',').map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-gray-800/50 border border-gray-700 rounded-lg text-xs text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <FiCalendar className="w-4 h-4" />
              Создан: {new Date(project.createdAt).toLocaleDateString("ru-RU")}
            </span>
            <span className="flex items-center gap-1">
              <FiUsers className="w-4 h-4" />
              {project.teamSize}/{project.maxTeamCount} участников
            </span>
            <span className="flex items-center gap-1">
              <FiStar className="w-4 h-4 text-yellow-400" />
              {project.rating}
            </span>
          </div>
        </div>
      </div>

      {/* Ссылки */}
      <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-gray-700/30">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
          >
            GitHub
            <FiExternalLink className="w-3 h-3" />
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
          >
            <FiExternalLink className="w-4 h-4" />
            Live Demo
            <FiExternalLink className="w-3 h-3" />
          </a>
        )}
        <button
          onClick={() => copyToClipboard(window.location.href)}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
        >
          {copied ? (
            <>
              <FiCheck className="w-4 h-4 text-emerald-400" />
              Скопировано!
            </>
          ) : (
            <>
              <FiLink className="w-4 h-4" />
              Скопировать ссылку
            </>
          )}
        </button>
      </div>
    </div>
  );
};

// ----- СТАТИСТИКА ПРОЕКТА -----
const ProjectStats = ({ project }: { project: Project }) => {
  const stats = [
    {
      label: "Участников",
      value: `${project.teamSize}/${project.maxTeamCount}`,
      icon: FiUsers,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Выполнено задач",
      value: `${project.tasksCompleted}/${project.tasksTotal}`,
      icon: LuListChecks,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Прогресс",
      value: `${Math.round(project.progress)}%`,
      icon: FiBarChart,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Pull Requests",
      value: "7",
      icon: FiGitPullRequest,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4 text-center"
        >
          <div className={`p-2 rounded-lg ${stat.bg} w-fit mx-auto mb-2`}>
            <stat.icon className={`w-4 h-4 ${stat.color}`} />
          </div>
          <p className="text-xl font-bold text-white">{stat.value}</p>
          <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

// ----- ОСНОВНАЯ СТРАНИЦА -----
export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params?.id as string;

  // В реальном проекте здесь был бы запрос к API
  const project = MOCK_PROJECT;
  const team = MOCK_TEAM;
  const mentor = MOCK_MENTOR;

  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Обзор", icon: <FiActivity className="w-4 h-4" /> },
    { id: "tasks", label: "Задачи", icon: <LuListChecks className="w-4 h-4" /> },
    {
      id: "pr",
      label: "Pull Requests",
      icon: <FiGitPullRequest className="w-4 h-4" />,
    },
    {
      id: "activity",
      label: "Активность",
      icon: <FiClock className="w-4 h-4" />,
    },
  ];

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-200 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-blue-500 border-t-transparent mx-auto" />
          <p className="mt-4 text-gray-400">Загрузка проекта...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  text-gray-200 py-6 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto space-y-6">
        {/* Назад */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition"
        >
          <FiArrowLeft className="w-4 h-4" />
          Назад к проектам
        </Link>

        {/* Хедер */}
        <ProjectHeader project={project} />

        {/* Прогресс */}
        <ProgressBar progress={project.progress} project={project} />

        {/* Статистика */}
        <ProjectStats project={project} />

        {/* Табы */}
        <div className="flex flex-wrap gap-1 bg-gray-800/20 border border-gray-700/30 rounded-xl p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2
                ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/30"
                }
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Контент */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {activeTab === "overview" && (
              <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">О проекте</h3>
                <p className="text-gray-300 leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-800/30 rounded-xl p-3">
                    <p className="text-gray-400">Создан</p>
                    <p className="text-white">
                      {new Date(project.createdAt).toLocaleDateString("ru-RU")}
                    </p>
                  </div>
                  <div className="bg-gray-800/30 rounded-xl p-3">
                    <p className="text-gray-400">Статус</p>
                    <p className="text-white capitalize">{project.status}</p>
                  </div>
                  <div className="bg-gray-800/30 rounded-xl p-3">
                    <p className="text-gray-400">Уровень</p>
                    <p className="text-white capitalize">{project.level}</p>
                  </div>
                  <div className="bg-gray-800/30 rounded-xl p-3">
                    <p className="text-gray-400">Рейтинг</p>
                    <p className="text-white">{project.rating} ⭐</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "tasks" && (
              <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-6">
                <TasksList projectId={project.id} />
              </div>
            )}

            {activeTab === "pr" && (
              <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-6">
                <PullRequestsList projectId={project.id} />
              </div>
            )}

            {activeTab === "activity" && (
              <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-6">
                <ActivityFeed projectId={project.id} />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <TeamSection />
          </div>
        </div>
      </div>
    </div>
  );
}

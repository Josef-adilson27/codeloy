// app/mentor/page.tsx
"use client";
import Link from "next/link";
import { MentorHelpRequestsList } from "./MentorHelpRequestCard";
import { FiCalendar, FiClock, FiStar, FiUsers } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";
import { LuFolderGit } from "react-icons/lu";

// ============================================
// МОКОВЫЕ ДАННЫЕ ДЛЯ МЕНТОРА
// ============================================

const MOCK_MENTOR_STATS = {
  activeMentorships: 3,
  totalMentees: 12,
  totalHours: 48,
  averageRating: 4.8,
  pendingRequests: 2,
  upcomingSessions: 1,
  completedProjects: 8,
  totalReviews: 24,
};

const MOCK_MENTOR_PROJECTS = [
  {
    id: "1",
    name: "TaskFlow — система управления проектами",
    description: "Платформа для управления задачами и проектами в команде",
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    status: "active" as const,
    participants: 5,
    progress: 75,
    nextSession: "Сегодня, 15:00",
    lastActivity: "2 часа назад",
  },
  {
    id: "2",
    name: "E-Commerce Platform",
    description: "Высоконагруженная платформа для интернет-магазинов",
    techStack: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    status: "active" as const,
    participants: 4,
    progress: 45,
    nextSession: "Завтра, 11:00",
    lastActivity: "5 часов назад",
  },
  {
    id: "3",
    name: "AI Chat Assistant",
    description:
      "Чат-бот с искусственным интеллектом для поддержки пользователей",
    techStack: ["Python", "FastAPI", "React", "TensorFlow"],
    status: "completed" as const,
    participants: 3,
    progress: 100,
    nextSession: null,
    lastActivity: "3 дня назад",
  },
];



// ============================================
// СТАТИСТИКА
// ============================================

const MentorStats = () => {
  const stats = [
    {
      label: "Активных менторств",
      value: MOCK_MENTOR_STATS.activeMentorships,
      icon: FiUsers,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Всего подопечных",
      value: MOCK_MENTOR_STATS.totalMentees,
      icon: FaGraduationCap,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Часов менторства",
      value: MOCK_MENTOR_STATS.totalHours,
      icon: FiClock,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Рейтинг",
      value: MOCK_MENTOR_STATS.averageRating,
      icon: FiStar,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      suffix: "⭐",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="group relative bg-gray-800/30 border border-gray-700/30 rounded-2xl p-5 hover:border-gray-600/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {stat.value}
                  {stat.suffix && ` ${stat.suffix}`}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent group-hover:via-blue-500/50 transition-all duration-300" />
        </div>
      ))}
    </div>
  );
};


const ActiveProjects = () => {

  const activeProjects = MOCK_MENTOR_PROJECTS.filter(
    (p) => p.status === "active",
  );

  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <LuFolderGit className="w-4 h-4 text-blue-400" />
          Активные проекты ({activeProjects.length})
        </h3>
        <Link
          href="/mentor/projects"
          className="text-sm text-blue-400 hover:underline"
        >
          Все проекты →
        </Link>
      </div>

      <div className="space-y-3">
        {activeProjects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-800/20 border border-gray-700/20 rounded-xl p-4 hover:border-gray-600 transition"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-white font-medium text-sm">
                    {project.name}
                  </h4>
                  <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                    Активен
                  </span>
                </div>
                <p className="text-gray-400 text-sm mt-1 line-clamp-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <FiUsers className="w-3 h-3" />
                    {project.participants} участников
                  </span>
                  <span className="flex items-center gap-1">
                    <FiClock className="w-3 h-3" />
                    {project.nextSession}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiCalendar className="w-3 h-3" />
                    {project.lastActivity}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-24">
                  <div className="bg-gray-700 rounded-full h-1.5">
                    <div
                      className="bg-blue-500 h-1.5 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1 text-right">
                    {project.progress}%
                  </p>
                </div>
                <Link
               href="/profile/search_employer_project"

              >
                <button className="px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-xs transition">
                  Перейти
                </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


export default function DashboardMentorMainContainer() {
  return (
    <div className="min-h-screen  text-gray-200 py-6 px-4 sm:px-6 lg:px-8">
      <div className=" mx-auto space-y-6">
        {/* Статистика */}
        <MentorStats />
        {/* Основной контент */}
        <div className="gap-6">
          <div className="lg:col-span-2 space-y-6">
            <MentorHelpRequestsList />
            <ActiveProjects />
          </div>
        </div>
      </div>
    </div>
  );
};
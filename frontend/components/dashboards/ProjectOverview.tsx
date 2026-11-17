import { useEffect, useState } from "react";
import {
  FiActivity,
  FiCalendar,
  FiCheckCircle,
  FiGitPullRequest,
  FiTarget,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import MetricCard from "./MetricCard";
import { Project } from "@/api/project/types";
import { CircularProgress } from "./CircularProgress";

const PLANNED_WEEKS = 4;
const MS_IN_DAY = 1000 * 60 * 60 * 24;

// Только поля, которые реально используются. Полный объект metrics передаётся как раньше
interface ProjectMetrics {
  developers: unknown[];
  mentors: unknown[];
  completedTasks: number;
  totalTasks: number;
  mergedPRs: number;
  openPRs: number;
  reviewTasks: number;
  inProgressTasks: number;
}

interface ProjectOverviewProps {
  progress: number;
  project: Project;
  metrics: ProjectMetrics;
}

// Склонение: "1 разработчик", "2 разработчика", "5 разработчиков"
const plural = (n: number, forms: [string, string, string]): string => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
};

export function ProjectOverview({
  progress,
  project,
  metrics,
}: ProjectOverviewProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  const { completedTasks, totalTasks } = metrics;
  const remainingTasks = Math.max(0, totalTasks - completedTasks);

  const developersCount = metrics.developers.length;
  const mentorsCount = metrics.mentors.length;

  const startMs = new Date(project.createdAt).getTime();
  const daysSinceStart = Number.isFinite(startMs)
    ? Math.max(0, Math.floor((Date.now() - startMs) / MS_IN_DAY))
    : 0;

  // реальный темп вместо захардкоженного "+12%"
  const tasksPerDay =
    daysSinceStart > 0 ? completedTasks / daysSinceStart : completedTasks;

  // ============================================
  // КРУГОВОЙ ПРОГРЕСС
  // ============================================
  const size = 96;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2; // 👈 45
  const circumference = 2 * Math.PI * radius; // 👈 282.74
  const strokeDashoffset =
    circumference - (animatedProgress / 100) * circumference;

  return (
    <section aria-label="Обзор проекта" className="card-primary shadow-lg p-4">
      {/* ============================================
          ВСЁ В ОДИН РЯД
          ============================================ */}
      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
        {/* ============================================
            КРУГОВОЙ ПРОГРЕСС
            ============================================ */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <CircularProgress total={20} percent={60} />
        </div>

        {/* ============================================
            МЕТРИКИ
            ============================================ */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
          <MetricCard
            icon={<FiUsers className="w-4 h-4" />}
            label="В команде"
            value={`${developersCount} ${plural(developersCount, ["разработчик", "разработчика", "разработчиков"])}`}
            subtext={
              mentorsCount > 0
                ? `+${mentorsCount} ${plural(mentorsCount, ["ментор", "ментора", "менторов"])}`
                : "без менторов"
            }
            color="primary"
          />
          <MetricCard
            icon={<FiCheckCircle className="w-4 h-4" />}
            label="Задачи"
            value={`${completedTasks}/${totalTasks}`}
            subtext={
              totalTasks === 0
                ? "Задач пока нет"
                : remainingTasks === 0
                  ? "Все задачи выполнены"
                  : `Осталось: ${remainingTasks}`
            }
            color="green"
          />
          <MetricCard
            icon={<FiGitPullRequest className="w-4 h-4" />}
            label="PR"
            value={`${metrics.mergedPRs} влито`}
            subtext={`${metrics.openPRs} открыто`}
            color="accent"
          />
          <MetricCard
            icon={<FiActivity className="w-4 h-4" />}
            label="Активность"
            value={`${metrics.reviewTasks} ревью`}
            subtext={`${metrics.inProgressTasks} в работе`}
            color="yellow"
          />
        </div>
      </div>

      {/* ============================================
          НИЖНЯЯ СТРОКА (даты)
          ============================================ */}
      <div className="mt-3 pt-3 border-t border-gray-800 flex items-center justify-between text-[11px] text-gray-500 flex-wrap gap-2">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1">
            <FiCalendar className="w-3 h-3" />
            <span>
              Старт:{" "}
              {new Date(project.createdAt).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "short",
              })}
              {" · "}
              {daysSinceStart} {plural(daysSinceStart, ["день", "дня", "дней"])}{" "}
              в работе
            </span>
          </div>

          <div className="flex items-center gap-1">
            <FiTarget className="w-3 h-3" />
            <span>
              План: {PLANNED_WEEKS}{" "}
              {plural(PLANNED_WEEKS, ["неделя", "недели", "недель"])}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectOverview;

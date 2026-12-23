"use client";

import Link from "next/link";
import {
  FiGithub,
  FiExternalLink,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiUsers,
  FiTrendingUp,
  FiStar,
  FiList,
} from "react-icons/fi";

import { Project } from "@/api/project/types";

import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";
import { formatRuDate, safeHttpHref, STATUS_META } from "@/components/accounts/shared/utils";
import { ProfileEntityCard, ProfileEntityCardField } from "@/components/accounts/shared/layout/ProfileEntityCard";

const getStatusBadge = (status?: string | null) => ({
  label: STATUS_META[status ?? ""]?.label ?? status ?? "Неизвестно",
  className:
    STATUS_META[status ?? ""]?.className ??
    "bg-gray-800 text-gray-300 border-gray-700",
});

// ============================================
// КАРТОЧКА
// ============================================
interface ProjectDetailsCardProps {
  project: Project;
}

export const ProjectDetailsCard = ({ project }: ProjectDetailsCardProps) => {
  const isCompleted = project.status === "COMPLETED";
  const statusBadge = getStatusBadge(project.status);

  //  Технологии
  const techStack = project.techStack ?? [];

  //  Ссылки
  const githubHref = safeHttpHref(project.githubUrl);
  const liveHref = safeHttpHref(project.liveUrl);

  //  Даты
  const startDate = formatRuDate(project.startedAt ?? project.createdAt);
  const completedDate = formatRuDate(project.completedAt);

  // Участники
  const teamSize =
    project.currentTeamCount ??
    project.participants?.length ??
    project.teamSize ??
    0;

  //  Meta-строка (период + статус)
  const metaItems = [
    startDate && (
      <span key="start" className="inline-flex items-center gap-1">
        <FiCalendar className="w-3 h-3" />
        {startDate}
      </span>
    ),
    isCompleted && completedDate && (
      <span
        key="completed"
        className="inline-flex items-center gap-1 text-emerald-400 font-medium"
      >
        <FiCheckCircle className="w-3 h-3" />
        Завершён
      </span>
    ),
  ];
  const detailHref = project.id
    ? `platform_projects/${project.id}`
    : null;
    
  //  Ссылки в headerAction
  const headerAction =
    githubHref || liveHref ? (
      <div className="flex items-center gap-1.5">
        {githubHref && (
          <Link
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/[0.06] text-gray-400 hover:text-white transition"
            title="GitHub"
            aria-label="GitHub"
          >
            <FiGithub className="w-4 h-4" />
          </Link>
        )}
        {liveHref && (
          <Link
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-500/10 text-gray-400 hover:text-blue-400 transition"
            title="Демо"
            aria-label="Демо"
          >
            <FiExternalLink className="w-4 h-4" />
          </Link>
        )}
      </div>
    ) : undefined;

  //  Footer-поля
  const footerFields: ProfileEntityCardField[] = [
    {
      id: "tasks",
      icon: <FiList className="w-3.5 h-3.5" />,
      value: `${project.tasksCompleted} / ${project.tasksTotal}`,
      title: "Задач выполнено",
    },
    {
      id: "team",
      icon: <FiUsers className="w-3.5 h-3.5" />,
      value: `${teamSize} чел.`,
      title: "Команда",
    },
    {
      id: "progress",
      icon: <FiTrendingUp className="w-3.5 h-3.5" />,
      value: `${Math.round(project.progress ?? 0)}%`,
      title: "Прогресс",
    },
    ...(project.rating
      ? [
          {
            id: "rating",
            icon: <FiStar className="w-3.5 h-3.5" />,
            value: `${project.rating.toFixed(1)} / 10`,
            title: "Рейтинг",
          },
        ]
      : []),
    ...(isCompleted && completedDate
      ? [
          {
            id: "completed",
            icon: <FiCheckCircle className="w-3.5 h-3.5 text-emerald-400" />,
            value: completedDate,
            title: "Дата завершения",
          },
        ]
      : []),
  ];

  return (
    <ProfileEntityCard
      href={detailHref}
      metaItems={metaItems}
      title={project.name}
      subtitle={
        <span className="inline-flex items-center gap-2">
          {project.description}
          <span
            className={`px-2 py-0.5 text-xs rounded-md border shrink-0 ${statusBadge.className}`}
          >
            {statusBadge.label}
          </span>
        </span>
      }
      headerAction={headerAction}
      middleSlot={
        techStack.length > 0 ? (
          <CardTechStackList
            techStack={techStack}
            maxVisible={100}
            emptyText={null}
          />
        ) : undefined
      }
      footerFields={footerFields}
    />
  );
};

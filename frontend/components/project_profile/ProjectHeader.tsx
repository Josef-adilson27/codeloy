"use client";

import Link from "next/link";
import { Project, ProjectParticipant } from "@/api/project/types";
import { BackButton } from "@/components/ui/BackButton";
import { areaOptions } from "@/components/project_create/constants";
import {
  formatRuDate,
  safeHttpHref,
  STATUS_META,
} from "@/components/user_profile/profiles/types";
import {
  FiCalendar,
  FiCheckCircle,
  FiEdit2,
  FiExternalLink,
  FiGithub,
  FiGlobe,
  FiLayers,
  FiLink2,
  FiMessageSquare,
  FiPauseCircle,
  FiStar,
} from "react-icons/fi";

interface ProjectHeaderProps {
  project: Project;
  teamlead?: ProjectParticipant;
  isTeamlead: boolean;
  isParticipant: boolean;
}

const ARCHIVED_STATUS_META = {
  label: "Архивирован",
  className: "bg-gray-700/40 text-gray-300 border-gray-600/50",
};

const getInitials = (name?: string | null) => {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
};

export const ProjectHeader = ({
  project,
  teamlead,
  isTeamlead,
  isParticipant,
}: ProjectHeaderProps) => {
  const statusMeta =
    project.status === "ARCHIVED"
      ? ARCHIVED_STATUS_META
      : (STATUS_META[project.status] ?? {
          label: project.status,
          className: "bg-gray-800 text-gray-300 border-gray-700",
        });

  const areaLabel =
    areaOptions.find((opt) => opt.value === project.area)?.label ??
    project.area;

  const githubHref = safeHttpHref(project.githubUrl);
  const liveHref = safeHttpHref(project.liveUrl);

  const customLinks = (project.links ?? [])
    .map((item, idx) => {
      if (typeof item === "string") {
        const href = safeHttpHref(item);
        return href ? { id: `link-${idx}`, name: "Ссылка", href } : null;
      }
      const href = safeHttpHref(item.link);
      return href ? { id: item.id, name: item.name || "Ссылка", href } : null;
    })
    .filter((item): item is { id: string; name: string; href: string } =>
      Boolean(item),
    );

  const createdLabel = formatRuDate(project.createdAt);
  const completedLabel = formatRuDate(project.completedAt);

  return (
    <header className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">


        <div className="flex flex-wrap items-center gap-2">
          {isParticipant && (
            <Link
              href="/profile/chat"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-200 bg-gray-900/70 border border-gray-800 hover:border-gray-700 hover:text-white transition-colors whitespace-nowrap"
            >
              <FiMessageSquare className="w-4 h-4 text-gray-400" />
              <span>Чат проекта</span>
            </Link>
          )}
          {isTeamlead && (
            <Link
              href={`/profile/edit_project/${project.id}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-blue-300 bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 hover:text-blue-200 transition-colors whitespace-nowrap"
            >
              <FiEdit2 className="w-3.5 h-3.5" />
              <span>Редактировать</span>
            </Link>
          )}
        </div>
      </div>

      <div className="card-primary p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs text-gray-400">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border ${statusMeta.className}`}
          >
            {project.status === "COMPLETED" && (
              <FiCheckCircle className="w-3.5 h-3.5" />
            )}
            {project.status === "PAUSED" && (
              <FiPauseCircle className="w-3.5 h-3.5" />
            )}
            {statusMeta.label}
          </span>

          {areaLabel && (
            <span className="inline-flex items-center gap-1.5 text-gray-300">
              <FiLayers className="w-3.5 h-3.5 text-gray-500" />
              <span>{areaLabel}</span>
            </span>
          )}

          {typeof project.rating === "number" && project.rating > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-gray-200 font-medium tabular-nums">
                <FiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                {project.rating.toFixed(1)}
              </span>
            </>
          )}

          {createdLabel && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <FiCalendar className="w-3.5 h-3.5 text-gray-500" />
                Создан {createdLabel}
              </span>
            </>
          )}

          {completedLabel && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">
                Завершён {completedLabel}
              </span>
            </>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight break-words">
          {project.name}
        </h1>

        {project.status === "PAUSED" && project.pauseReason?.trim() && (
          <div className="rounded-lg bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 text-xs sm:text-sm text-amber-200 flex items-start gap-2">
            <FiPauseCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-medium text-amber-300">
                Причина паузы:{" "}
              </span>
              <span className="text-amber-100/90">{project.pauseReason}</span>
            </div>
          </div>
        )}

        {(teamlead?.user || githubHref || liveHref || customLinks.length > 0) && (
          <div className="pt-3 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-3">
            {teamlead?.user ? (
              <Link
                href={`/profile/search/user/${teamlead.user.id}`}
                className="inline-flex items-center gap-2.5 group min-w-0"
              >
                {teamlead.user.avatar ? (
                  <img
                    src={teamlead.user.avatar}
                    alt={teamlead.user.name}
                    className="w-7 h-7 rounded-full object-cover border border-gray-700 shrink-0"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-gray-800 border border-gray-700 text-[11px] font-medium text-gray-300 flex items-center justify-center shrink-0">
                    {getInitials(teamlead.user.name)}
                  </span>
                )}
                <span className="text-xs sm:text-sm text-gray-400 truncate">
                  Тимлид:{" "}
                  <span className="text-gray-200 font-medium group-hover:text-blue-400 transition-colors">
                    {teamlead.user.name}
                  </span>
                </span>
              </Link>
            ) : (
              <span />
            )}

            <div className="flex flex-wrap items-center gap-2">
              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-200 bg-gray-900/80 border border-gray-800 hover:border-gray-700 hover:text-white transition-colors whitespace-nowrap"
                >
                  <FiGithub className="w-3.5 h-3.5 text-gray-400" />
                  <span>GitHub</span>
                  <FiExternalLink className="w-3 h-3 text-gray-500" />
                </a>
              )}

              {liveHref && (
                <a
                  href={liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-200 bg-gray-900/80 border border-gray-800 hover:border-gray-700 hover:text-white transition-colors whitespace-nowrap"
                >
                  <FiGlobe className="w-3.5 h-3.5 text-gray-400" />
                  <span>Демо</span>
                  <FiExternalLink className="w-3 h-3 text-gray-500" />
                </a>
              )}

              {customLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-200 bg-gray-900/80 border border-gray-800 hover:border-gray-700 hover:text-white transition-colors whitespace-nowrap"
                >
                  <FiLink2 className="w-3.5 h-3.5 text-gray-400" />
                  <span>{item.name}</span>
                  <FiExternalLink className="w-3 h-3 text-gray-500" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
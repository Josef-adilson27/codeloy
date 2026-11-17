import React from "react";
import { TechnologiesList } from "@/components/ui/TechnologiesList";

import { getLevelColor, getProjectStatusColor } from "@/helpers/helpers";
import {

  FiCalendar,
  FiExternalLink,

} from "react-icons/fi";
import Link from "next/link";
import { Project } from "@/api/project/types";

export const DashboardHeader = ({ project }: { project: Project | null}) => {
  
  if(!project){
    return null
  }

  const statusLabel = project.status.toLowerCase();

  return (
    <div className="flex-1 min-w-0 space-y-3">
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="min-w-0 space-y-3">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white break-words">
            {project.name}
          </h1>

          {project.description && (
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-2xl">
              {project.description}
            </p>
          )}

          <div className="pt-1">
            <TechnologiesList techStack={project.techStack} />
          </div>
        </div>

        <div className="flex flex-wrap items-start gap-2 lg:shrink-0 pt-2">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${getProjectStatusColor(project.status)}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
            <span className="capitalize">{statusLabel}</span>
          </div>

          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${getLevelColor(project.level)}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
            <span>{project.level}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
        <span className="flex items-center gap-1.5">
          <FiCalendar className="w-4 h-4" />
          {new Date(project.createdAt).toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>

        {project.liveUrl && (
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
          >
            <FiExternalLink className="w-4 h-4" />
            <span className="hidden sm:inline">Live Demo</span>
          </Link>
        )}
      </div>
    </div>
  );
};
export default DashboardHeader;

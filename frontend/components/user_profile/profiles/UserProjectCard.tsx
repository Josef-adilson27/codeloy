"use client";

import { DeveloperProjectsDetails, TeamleadProjectsDetails } from "@/api/auth/types";
import { FiExternalLink } from "react-icons/fi";

interface UserProjectCardProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  project: any
  isExpanded: boolean;
  onToggle: () => void;
}

export const UserProjectCard = ({
  project,
  isExpanded,
  onToggle,
}: UserProjectCardProps) => {
  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left p-4 hover:bg-gray-800/50 transition"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-white font-medium">{project?.name || project?.project?.name}</h4>
              <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                {project?.status}
              </span>
              <span className="px-2 py-0.5 bg-gray-700/50 text-gray-400 text-xs rounded-full">
                {project?.myRole}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">
              {project?.project?.description}
            </p>
            <div className="flex flex-wrap gap-1 mt-2">
              {project?.project?.techStack?.slice(0, 4).map((tech: string) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-gray-700/30 text-gray-400 text-xs rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 ml-4 flex-shrink-0">
            <span className="text-sm text-gray-400">
              {project?.myContributions?.tasksCompleted}/
              {project?.myContributions?.tasksTotal} задач
            </span>
            <span className="text-sm text-emerald-400 font-medium">
              {project?.completionRate}%
            </span>
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="p-4 border-t border-gray-700/30 space-y-4">
          <div className="flex flex-wrap gap-2">
            {project?.project?.githubUrl && (
              <a
                href={project.project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition text-sm font-medium border border-gray-700"
              >
                GitHub Repo
              </a>
            )}

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg transition text-sm font-medium border border-blue-500/20"
            >
              <FiExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
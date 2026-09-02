"use client";

import { useProjects } from "@/contexts/ProjectContext";
import Link from "next/link";
import React from "react";

import { FiChevronRight, FiStar, FiUsers, FiCheckCircle } from "react-icons/fi";

export const CompletedProjectsList = () => {
  const { projects } = useProjects();

  // Фильтруем только завершенные проекты
  const completedProjects =
    projects?.filter((p) => p.status === "ACTIVE") || [];
  
  if (completedProjects.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <FiCheckCircle className="w-12 h-12 mx-auto text-gray-600 mb-3" />
        <p className="text-lg font-medium">Нет завершенных проектов</p>
        <p className="text-sm">Завершенные проекты появятся здесь</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {completedProjects.map((project) => (
        <Link
          key={project.id}
          href={`/profile/account/completed_projects/${project.id}`}
          className="block group"
        >
          <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800/20 border border-gray-700/30 hover:border-blue-500/30 hover:bg-gray-800/40 transition-all duration-200">
            {/* Левая часть */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-white truncate">
                  {project.name}
                </p>
                <span className="text-[10px] px-1.5 py-0.5 bg-green-500/20 text-green-400 rounded-full flex-shrink-0">
                  Завершен
                </span>
              </div>
              <div className="flex items-center gap-3 mt-0.5">
                <p className="text-xs text-gray-400 truncate">
                  {project.description}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                <span className="truncate max-w-[120px]">
                  {project.techStack}
                </span>
                <span className="w-1 h-1 bg-gray-600 rounded-full" />
                <span className="flex items-center gap-0.5">
                  <FiUsers className="w-3 h-3" />
                  {project.teamSize || 0}
                </span>
                <span className="flex items-center gap-0.5">
                  <FiStar className="w-3 h-3 text-yellow-500" />
                  {project.rating || 0}
                </span>
              </div>
            </div>

            {/* Правая часть */}
            <div className="flex items-center gap-3 flex-shrink-0 ml-4">
              <div className="text-right">
                <div className="text-xs text-gray-500">
                  {project.completedAt
                    ? new Date(project.completedAt).toLocaleDateString("ru-RU")
                    : "—"}
                </div>
                <div className="text-xs text-green-400">
                  {project.progress || 100}%
                </div>
              </div>
              <FiChevronRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};
export default CompletedProjectsList;

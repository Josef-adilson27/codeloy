"use client";

import { DeveloperRoleReqiuredForProject, Project } from "@/api/project/types";

export const ProjectPicker = ({
  projects,
  selectedProjectId,
  onSelect,
}: {
  projects: Project[];
  selectedProjectId: string | undefined;
  onSelect: (projectId: string) => void;
}) => (
  <div className="flex flex-col gap-1.5 w-full">
    <label className="text-sm font-medium text-gray-300 pl-0.5">Проект</label>
    <div className="space-y-2 max-h-44 overflow-y-auto custom-scroll pr-0.5">
      {projects.map((project) => {
        const isSelected = selectedProjectId === project.id;
        const hasOpenSlots = project.requiredRoles?.some(
          (r: DeveloperRoleReqiuredForProject) => r.count > 0,
        );

        return (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelect(project.id)}
            disabled={!hasOpenSlots}
            className={`w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-2 cursor-pointer ${
              isSelected
                ? "bg-blue-500/15 border-blue-500/70 text-white"
                : "bg-gray-800/50 border-gray-700/70 text-gray-300 hover:bg-gray-800/80 hover:border-gray-600"
            } ${!hasOpenSlots ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <span className="font-medium text-sm truncate">{project.name}</span>
            <div className="flex items-center gap-2 shrink-0">
              {!hasOpenSlots && (
                <span className="text-xs text-amber-400">Нет мест</span>
              )}
              {isSelected && (
                <span className="text-blue-400 text-xs font-medium">
                  Выбрано
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  </div>
);
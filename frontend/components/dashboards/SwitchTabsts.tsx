
import { Project } from "@/api/project/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useState, useEffect, useRef } from "react";
import { FaCheckCircle } from "react-icons/fa";
import {
  LuFolderGit,
  LuCheck,
  LuChevronDown,
  LuChevronUp,
  LuClock,
} from "react-icons/lu";

interface SimpleProjectTabsProps {
  projects?: Project[];
}
export const ProjectSwitchTabs = ({
  projects = [],
}: SimpleProjectTabsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { activeProject, setActiveProject } = useAppUserData();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const isActive = (projectId: string) => activeProject?.id === projectId;

  const statusConfig: Record<string, { label: string; dot: string; badge: string }> = {
    ACTIVE: {
      label: "Активен",
      dot: "bg-emerald-500",
      badge: "bg-emerald-500/20 text-emerald-400",
    },
    PAUSED: {
      label: "На паузе",
      dot: "bg-yellow-500",
      badge: "bg-yellow-500/20 text-yellow-400",
    },
    ARCHIVED: {
      label: "Архивирован",
      dot: "bg-gray-500",
      badge: "bg-gray-700 text-gray-400",
    },
  };

  const activeStatus = activeProject?.status
    ? statusConfig[activeProject.status]
    : undefined;

  return (
    <div className="space-y-3">
      {/* Заголовок */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-500/10">
            <LuFolderGit className="w-4 h-4 text-blue-400" />
          </div>
          <h3 className="text-sm font-medium text-gray-200">Проекты</h3>
        </div>
        <span className="px-2.5 py-0.5 text-xs font-medium bg-gray-800 text-gray-400 rounded-full border border-gray-700">
          {projects.length}
        </span>
      </div>

      {/* Кастомный селект */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          disabled={projects.length === 0}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className={`
            group w-full flex items-center justify-between gap-3 px-4 py-3 
            backdrop-blur-sm border
            ${isOpen ? "border-blue-500/50" : "border-gray-700"} 
            rounded-xl transition-all duration-200 
            bg-gray-900  
            focus:outline-none focus:ring-2 focus:ring-blue-500/30
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`flex-shrink-0 w-2 h-2 rounded-full ${
                activeStatus?.dot ?? "bg-gray-600"
              }`}
            />
            <span className="text-sm font-medium text-white truncate">
              {activeProject?.name || "Выберите проект"}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {isOpen ? (
              <LuChevronUp className="w-4 h-4 text-gray-400 transition-transform" />
            ) : (
              <LuChevronDown className="w-4 h-4 text-gray-400 transition-transform group-hover:text-gray-300" />
            )}
          </div>
        </button>

        {isOpen && (
          <div
            role="listbox"
            className="absolute top-full left-0 right-0 mt-2 z-50 
              bg-gray-900 border border-gray-700 rounded-xl 
              shadow-2xl shadow-black/50 overflow-hidden
              transition-all duration-200
              origin-top"
          >
            {projects.length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-gray-500">
                Проектов пока нет
              </div>
            ) : (
              <div className="py-1 max-h-64 overflow-y-auto custom-scroll">
                {projects.map((project) => {
                  const status = project.status
                    ? statusConfig[project.status]
                    : undefined;

                  return (
                    <button
                      key={project.id}
                      role="option"
                      aria-selected={isActive(project.id)}
                      onClick={() => {
                        setActiveProject(project);
                        setIsOpen(false);
                      }}
                      className={`
                        w-full flex items-center justify-between gap-3 px-4 py-2.5
                        hover:bg-gray-800/80 transition-colors duration-150
                        ${isActive(project.id) ? "bg-blue-500/10" : ""}
                        border-l-2 ${isActive(project.id) ? "border-blue-500" : "border-transparent"}
                      `}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex-shrink-0 w-4">
                          {isActive(project.id) && (
                            <LuCheck className="w-4 h-4 text-blue-400" />
                          )}
                        </div>

                        <span
                          className={`
                          text-sm truncate
                          ${isActive(project.id) ? "text-white font-medium" : "text-gray-300"}
                        `}
                        >
                          {project.name}
                        </span>
                      </div>

                      {status && (
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${status.badge}`}
                        >
                          {status.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default ProjectSwitchTabs;

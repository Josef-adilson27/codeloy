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
  <div>
    <label className="text-sm text-gray-400 block mb-1.5">Проект</label>
    <div className="space-y-2 max-h-40 overflow-y-auto custom-scroll">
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
            className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center justify-between
              ${isSelected ? "bg-blue-600/20 border-2 border-blue-500 text-white" : "bg-gray-800/50 border-2 border-transparent text-gray-300 hover:bg-gray-700/50"}
              ${!hasOpenSlots ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <span className="font-medium">{project.name}</span>
            <div className="flex items-center gap-2">
              {!hasOpenSlots && (
                <span className="text-xs text-yellow-500">Нет мест</span>
              )}
              {isSelected && (
                <span className="text-blue-400 text-sm font-medium">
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
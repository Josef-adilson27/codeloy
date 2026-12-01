import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { DeveloperRoleReqiuredForProject } from "@/api/project/types";
import {
  LEVEL_BADGE_STYLES,
  LEVEL_LABELS,
  POSITION_LABELS,
} from "./constants";

interface RoleSummaryCardProps {
  role: DeveloperRoleReqiuredForProject;
  isEditing?: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const RoleSummaryCard = ({
  role,
  isEditing = false,
  onEdit,
  onDelete,
}: RoleSummaryCardProps) => {
  const positionTitle = POSITION_LABELS[role.position] ?? role.position;
  const filled = role.filledCount ?? 0;

  return (
    <div
      className={`group rounded-xl p-4 border transition-colors ${
        isEditing
          ? "bg-blue-500/[0.08] border-blue-500/50"
          : "bg-gray-900/40 border-white/[0.08] hover:border-white/[0.18]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="text-sm font-semibold text-white truncate">
              {positionTitle}
            </h4>
            <span
              className={`text-[11px] px-2 py-0.5 rounded-md font-medium ${LEVEL_BADGE_STYLES[role.level]}`}
            >
              {LEVEL_LABELS[role.level]}
            </span>
            <span className="text-xs text-gray-400 tabular-nums">
              {filled > 0 ? `${filled}/${role.count} чел.` : `${role.count} чел.`}
            </span>
          </div>

          {(role.techStack ?? []).length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {(role.techStack ?? []).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-[11px] bg-white/[0.04] text-gray-300 rounded-md border border-white/[0.08]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {role.requirements && (
            <p className="text-gray-400 text-xs mt-2.5 leading-relaxed line-clamp-2">
              {role.requirements}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(role.id)}
            aria-label={`Редактировать роль ${positionTitle}`}
            title="Редактировать"
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/[0.08] rounded-md transition-colors cursor-pointer"
          >
            <FiEdit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(role.id)}
            aria-label={`Удалить роль ${positionTitle}`}
            title="Удалить"
            className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors cursor-pointer"
          >
            <FiTrash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
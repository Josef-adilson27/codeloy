import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { LEVEL_BADGE_STYLES, LEVEL_LABELS } from "./constants";
import { DeveloperRoleReqiuredForProject } from "@/api/project/types";

export const RoleSummaryCard = ({
  role,
  onEdit,
  onDelete,
}: {
  role: DeveloperRoleReqiuredForProject;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) => (
  <div className="group bg-gray-800/30 border border-gray-700/30 rounded-xl p-4 hover:border-gray-600/50 transition-all hover:-translate-y-0.5">
    <div className="flex items-start justify-between">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-white font-semibold">{role.position}</h3>
          <span
            className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${LEVEL_BADGE_STYLES[role.level]}`}
          >
            {LEVEL_LABELS[role.level]}
          </span>
          <span className="text-xs text-gray-500 bg-gray-800/50 px-2 py-0.5 rounded-full">
            ×{role.count}
          </span>
        </div>

        {role.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {role.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[10px] bg-gray-800/50 text-gray-400 rounded-full border border-gray-700/30"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {role.requirements && (
          <p className="text-gray-400 text-xs mt-2 leading-relaxed line-clamp-2">
            {role.requirements}
          </p>
        )}
      </div>

      <div className="flex gap-1 ml-4">
        <button
          type="button"
          onClick={() => onEdit(role.id)}
          className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition"
          title="Редактировать"
        >
          <FiEdit2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(role.id)}
          className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
          title="Удалить"
        >
          <FiTrash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </div>
);
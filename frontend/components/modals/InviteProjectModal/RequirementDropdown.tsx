import { useState } from "react";
import { FiChevronUp, FiChevronDown, FiCheck } from "react-icons/fi";

import { getRoleDisplayName } from "./roleNames";
import { DeveloperRoleReqiuredForProject } from "@/api/project/types";
import { LEVEL_LABELS } from "@/components/project_create/requireRolesCreate/constants";

export const RequirementDropdown = ({
  groupedRequirements,
  selectedReq,
  selectedRequirementId,
  onSelect,
}: {
  groupedRequirements: Record<string, DeveloperRoleReqiuredForProject[]>;
  selectedReq: DeveloperRoleReqiuredForProject | null;
  selectedRequirementId: string | null;
  onSelect: (requirementId: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (requirementId: string) => {
    onSelect(requirementId);
    setIsOpen(false);
  };

  return (
    <div>
      <label className="text-sm text-gray-400 block mb-1.5">
        Роль в проекте
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className={`w-full px-4 py-2.5 text-left rounded-xl transition-all duration-200 flex items-center justify-between
            ${selectedReq ? "bg-blue-600/20 border-2 border-blue-500 text-white" : "bg-gray-800/50 border-2 border-gray-700 text-gray-300 hover:bg-gray-700/50"}`}
        >
          <span>
            {selectedReq
              ? `${getRoleDisplayName(selectedReq.position)} · ${LEVEL_LABELS[selectedReq.level] || selectedReq.level} (${selectedReq.count} мест)`
              : "Выберите роль"}
          </span>
          {isOpen ? (
            <FiChevronUp className="w-4 h-4" />
          ) : (
            <FiChevronDown className="w-4 h-4" />
          )}
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 mt-1 w-full bg-gray-800 border border-gray-700 rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto custom-scroll">
            {Object.entries(groupedRequirements).map(([position, reqs]) => (
              <div key={position} className="border-b border-gray-700/30 last:border-0">
                <div className="px-4 py-2 text-xs font-medium text-gray-500 bg-gray-800/50">
                  {getRoleDisplayName(position)}
                </div>
                {reqs.map((req) => {
                  // Сравниваем по уникальному req.id, а не по req.position —
                  // именно это обеспечивает выбор ОДНОЙ конкретной позиции (уровня)
                  const isSelected = selectedRequirementId === req.id;

                  return (
                    <button
                      key={req.id}
                      type="button"
                      onClick={() => handleSelect(req.id)}
                      className={`w-full px-4 py-2.5 text-left transition-colors flex items-center justify-between
                        ${isSelected ? "bg-blue-600/20 text-blue-400" : "text-gray-300 hover:bg-gray-700/50"}`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">
                            Уровень: {LEVEL_LABELS[req.level] || req.level}
                          </span>
                          <span className="text-xs text-gray-500">
                            ({req.count} мест)
                          </span>
                        </div>
                        {req.techStack?.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {req.techStack.slice(0, 3).map((tech) => (
                              <span
                                key={tech}
                                className="px-1.5 py-0.5 text-[9px] bg-gray-700/50 rounded text-gray-400"
                              >
                                {tech}
                              </span>
                            ))}
                            {req.techStack.length > 3 && (
                              <span className="px-1.5 py-0.5 text-[9px] text-gray-500">
                                +{req.techStack.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                        {req.requirements && (
                          <p className="text-[10px] text-gray-500 mt-1 truncate">
                            {req.requirements}
                          </p>
                        )}
                      </div>
                      {isSelected && (
                        <FiCheck className="w-4 h-4 text-blue-400 ml-2 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
"use client";

import { useCallback, useRef, useState } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";
import { getRoleDisplayName } from "./roleNames";
import { DeveloperRoleReqiuredForProject } from "@/api/project/types";
import { LEVEL_LABELS } from "@/components/project_create/requireRolesCreate/constants";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";
import { useClickOutside } from "@/hooks/dom/useClickOutside";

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
  const containerRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  useClickOutside(containerRef, isOpen, close);

  const handleSelect = (requirementId: string) => {
    onSelect(requirementId);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-medium text-gray-300 pl-0.5">
        Роль в проекте
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={`w-full min-h-[42px] px-3.5 py-2.5 text-left rounded-xl border text-sm font-medium transition-all duration-200 flex items-center justify-between gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500/25 ${
            isOpen
              ? "bg-gray-800/60 border-sky-500 text-white"
              : selectedReq
                ? "bg-blue-500/15 border-blue-500/60 text-white"
                : "bg-[var(--input-primary-bg)] border-gray-700/80 text-gray-300 hover:border-gray-600"
          }`}
        >
          <span className="truncate">
            {selectedReq
              ? `${getRoleDisplayName(selectedReq.position)} · ${LEVEL_LABELS[selectedReq.level] || selectedReq.level} (${selectedReq.count} мест)`
              : "Выберите роль"}
          </span>
          <FiChevronDown
            aria-hidden="true"
            className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div
            role="listbox"
            className="absolute top-full left-0 mt-2 w-full bg-gray-900 border border-gray-700 rounded-xl shadow-2xl shadow-black/50 z-30 max-h-60 overflow-y-auto custom-scroll"
          >
            {Object.entries(groupedRequirements).map(([position, reqs]) => (
              <div
                key={position}
                className="border-b border-gray-800 last:border-0"
              >
                <div className="px-3.5 py-2 text-xs font-medium text-gray-500 bg-gray-900/80">
                  {getRoleDisplayName(position)}
                </div>
                {reqs.map((req) => {
                  const isSelected = selectedRequirementId === req.id;

                  return (
                    <button
                      key={req.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(req.id)}
                      className={`w-full px-3.5 py-2.5 text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isSelected
                          ? "bg-sky-500/10 text-sky-300"
                          : "text-gray-300 hover:bg-gray-800/60 hover:text-white"
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium">
                            Уровень: {LEVEL_LABELS[req.level] || req.level}
                          </span>
                          <span className="text-xs text-gray-500 tabular-nums">
                            ({req.count} мест)
                          </span>
                        </div>
                        <CardTechStackList
                          techStack={req.techStack}
                          maxVisible={3}
                          size={13}
                          showLabels
                          singleLine={false}
                          emptyText={null}
                          className="mt-1"
                        />
                        {req.requirements && (
                          <p className="text-[11px] text-gray-500 mt-1 truncate">
                            {req.requirements}
                          </p>
                        )}
                      </div>
                      {isSelected && (
                        <FiCheck className="w-4 h-4 text-sky-400 shrink-0" />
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
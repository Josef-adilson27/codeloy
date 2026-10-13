"use client";
import { TaskStatus } from "@/api/taskboard/types";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { statusConfig } from "./card.config";

const ALL_STATUSES: TaskStatus[] = [
  "BACKLOG",
  "TODO",
  "IN_PROGRESS",
  "REVIEW",
  "COMPLETED",
  "OVERDUE",
  "DEFERRED",
];

interface TaskStatusSelectProps {
  value: TaskStatus;
  onChange: (status: TaskStatus) => void;
  disabled?: boolean;
  /** Для drag-n-drop или мелких карточек — скрыть label, оставить точку */
  compact?: boolean;
}

export const TaskStatusSelect = ({
  value,
  onChange,
  disabled = false,
  compact = false,
}: TaskStatusSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = statusConfig[value];

  
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={ref} className="relative" onClick={(e) => e.stopPropagation()}>
      {/* Кнопка с текущим статусом */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((v) => !v)}
        className={`
          flex items-center gap-1.5 px-2 py-0.5 rounded-full
          border text-[10px] font-medium transition
          cursor-pointer
          ${current.bg} ${current.color} ${current.border}
          hover:brightness-125
          disabled:opacity-50 disabled:cursor-not-allowed
        `}
        title="Изменить статус"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${current.dot}`} />
        {!compact && <span>{current.label}</span>}
        <FiChevronDown className="w-3 h-3 opacity-60" />
      </button>

      {/* Выпадающий список */}
      {isOpen && (
        <div
          role="listbox"
          className="
            absolute right-0 z-30 mt-1 py-1 min-w-[160px]
            bg-gray-900/95 border border-gray-700/60 rounded-lg
            shadow-xl shadow-black/40 backdrop-blur-md
          "
        >
          {ALL_STATUSES.map((status) => {
            const cfg = statusConfig[status];
            const isActive = status === value;

            return (
              <button
                key={status}
                role="option"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  if (status !== value) onChange(status);
                }}
                className={`
                  w-full flex items-center gap-2 px-3 py-2
                  text-xs transition text-left cursor-pointer
                  ${
                    isActive
                      ? "bg-blue-950/40 text-blue-200"
                      : "text-gray-300 hover:bg-gray-800/60 hover:text-white"
                  }
                `}
              >
                <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                <span className="flex-1">{cfg.label}</span>
                {isActive && (
                  <span className="text-[10px] text-blue-400">●</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
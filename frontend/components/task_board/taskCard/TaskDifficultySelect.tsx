"use client";

import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import type { TaskDifficulty } from "@/api/taskboard/types";
import { difficultyConfig } from "./card.config";

const ALL_DIFFICULTIES: TaskDifficulty[] = ["EASY", "MEDIUM", "HIGH", "EXPERT"];

interface DifficultyBarsProps {
  level: number;
  barClass: string;
}

const DifficultyBars = ({ level, barClass }: DifficultyBarsProps) => (
  <span className="inline-flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
    {[1, 2, 3, 4].map((step) => (
      <span
        key={step}
        className={`w-[3px] rounded-full transition-colors ${
          step === 1
            ? "h-1.5"
            : step === 2
              ? "h-2"
              : step === 3
                ? "h-2.5"
                : "h-3"
        } ${step <= level ? barClass : "bg-gray-700/80"}`}
      />
    ))}
  </span>
);

interface TaskDifficultySelectProps {
  value: TaskDifficulty;
  onChange: (difficulty: TaskDifficulty) => void;
  disabled?: boolean;
}

export const TaskDifficultySelect = ({
  value,
  onChange,
  disabled = false,
}: TaskDifficultySelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const safeValue: TaskDifficulty = difficultyConfig[value] ? value : "MEDIUM";
  const current = difficultyConfig[safeValue];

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
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((v) => !v)}
        className={`
          flex items-center gap-1.5 px-2 py-0.5 rounded-md
          border text-[11px] font-medium transition
          cursor-pointer
          ${current.bg} ${current.color} ${current.border}
          hover:brightness-125
          disabled:opacity-50 disabled:cursor-not-allowed
        `}
        title={`Сложность: ${current.label} (${current.points} SP)`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <DifficultyBars level={current.level} barClass={current.bar} />
        <span>{current.shortLabel}</span>
        <span className="opacity-70 tabular-nums">{current.points}</span>
        <FiChevronDown className="w-3 h-3 opacity-60" />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Выбор сложности задачи"
          className="
            absolute left-0 mt-1 py-1 min-w-[168px] z-50
            bg-gray-900/95 border border-gray-700/60 rounded-lg
            shadow-xl shadow-black/40 backdrop-blur-md
          "
        >
          {ALL_DIFFICULTIES.map((difficulty) => {
            const cfg = difficultyConfig[difficulty];
            const isActive = difficulty === safeValue;

            return (
              <button
                key={difficulty}
                role="option"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  if (difficulty !== safeValue) onChange(difficulty);
                }}
                className={`
                  w-full flex items-center gap-2 px-3 py-1.5
                  transition text-left cursor-pointer text-[13px]
                  ${
                    isActive
                      ? "bg-blue-950/40 text-blue-200"
                      : "text-gray-300 hover:bg-gray-800/60 hover:text-white"
                  }
                `}
              >
                <DifficultyBars level={cfg.level} barClass={cfg.bar} />
                <span className="flex-1">{cfg.label}</span>
                <span className="text-[11px] text-gray-500 tabular-nums">
                  {cfg.points} SP
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
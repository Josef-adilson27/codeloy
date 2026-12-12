"use client";

import { useState, type KeyboardEvent } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiLoader,
  FiPlus,
  FiSearch,
  FiUser,
  FiX,
} from "react-icons/fi";
import type { VotingProjectStatus } from "@/api/project-votes_api/types";
import ComboBox from "@/components/ui/inputs/ComboBox";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import { VOTE_TECH_PRESETS } from "./constants";

export type VoteSortField = "votes" | "createdAt" | "updatedAt" | "name";
export type VoteSortOrder = "asc" | "desc";

const VOTE_STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: "", label: "Все статусы" },
  { value: "OPEN_FOR_TEAMLEAD", label: "Ищет тимлида" },
  { value: "PICKED_BY_TEAMLEAD", label: "Есть тимлид" },
  { value: "LAUNCHED", label: "Запущен" },
  { value: "ARCHIVED", label: "Архив" },
];

const VOTE_SORT_OPTIONS: { value: VoteSortField; label: string }[] = [
  { value: "votes", label: "По голосам" },
  { value: "createdAt", label: "По дате создания" },
  { value: "updatedAt", label: "По обновлению" },
  { value: "name", label: "По названию" },
];

interface VotingFiltersProps {
  searchInput: string;
  debouncedSearch: string;
  onSearchChange: (value: string) => void;

  status: VotingProjectStatus | undefined;
  onStatusChange: (status: VotingProjectStatus | undefined) => void;

  sortBy: VoteSortField;
  onSortByChange: (sortBy: VoteSortField) => void;

  sortOrder: VoteSortOrder;
  onSortOrderToggle: () => void;

  techStack: string[];
  availableTechStack?: readonly string[];
  onToggleTechStack: (tech: string) => void;
  onAddCustomTech: (tech: string) => void;

  onlyMine: boolean;
  onToggleOnlyMine: () => void;

  hasActiveFilters: boolean;
  totalItems: number;
  onClearFilters: () => void;
}

export const VotingFilters = ({
  searchInput,
  debouncedSearch,
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderToggle,
  techStack,
  availableTechStack = VOTE_TECH_PRESETS,
  onToggleTechStack,
  onAddCustomTech,
  onlyMine,
  onToggleOnlyMine,
  hasActiveFilters,
  totalItems,
  onClearFilters,
}: VotingFiltersProps) => {
  const [techInput, setTechInput] = useState("");

  const handleAddTech = () => {
    const trimmed = techInput.trim();
    if (!trimmed) return;
    onAddCustomTech(trimmed);
    setTechInput("");
  };

  const handleTechKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTech();
    }
  };

  const customSelectedTech = techStack.filter(
    (tech) => !availableTechStack.includes(tech),
  );

  return (
    <div className="bg-[var(--card-primary)] border border-[var(--border-card)] rounded-2xl p-4 space-y-3">
      {/* Row 1: Search, Status, Sort */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <div className="relative lg:col-span-5">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none z-10" />
          <PrimaryInput
            type="text"
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по названию или описанию..."
            aria-label="Поиск по заявкам"
            className="w-full bg-black/30 border border-white/10 rounded-xl pl-9 pr-14 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
          />
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 z-10">
            {searchInput !== debouncedSearch && (
              <FiLoader className="w-4 h-4 text-gray-500 animate-spin" />
            )}
            {searchInput && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Очистить поиск"
                className="w-6 h-6 flex items-center justify-center rounded-md text-gray-400 hover:text-white hover:bg-white/[0.08] transition cursor-pointer"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <ComboBox
          data={VOTE_STATUS_OPTIONS}
          value={{ status: status ?? "" }}
          onChange={(patch) =>
            onStatusChange((patch.status as VotingProjectStatus) || undefined)
          }
          fieldName="status"
          placeholder="Все статусы"
          className="lg:col-span-3"
        />

        <div className="flex items-center gap-2 lg:col-span-4">
          <ComboBox
            data={VOTE_SORT_OPTIONS}
            value={{ sortBy }}
            onChange={(patch) => {
              if (patch.sortBy) onSortByChange(patch.sortBy);
            }}
            fieldName="sortBy"
            placeholder="Сортировка"
            className="flex-1 min-w-0"
          />

          <button
            type="button"
            onClick={onSortOrderToggle}
            title={sortOrder === "asc" ? "По возрастанию" : "По убыванию"}
            aria-label="Переключить направление сортировки"
            className="px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-gray-300 hover:text-white hover:bg-white/[0.06] transition cursor-pointer shrink-0"
          >
            {sortOrder === "asc" ? (
              <FiArrowUp className="w-4 h-4" />
            ) : (
              <FiArrowDown className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Quick Toggle Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggleOnlyMine}
          aria-pressed={onlyMine}
          className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0 ${
            onlyMine
              ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
              : "bg-black/25 border-white/10 text-gray-300 hover:bg-white/[0.05]"
          }`}
        >
          <FiUser className="w-3.5 h-3.5" />
          <span>Мои заявки</span>
        </button>
      </div>

      {/* Row 3: Tech Stack Chips & Custom Input */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-gray-500 mr-1">Стек:</span>
          {availableTechStack.map((tech) => {
            const isActive = techStack.includes(tech);
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onToggleTechStack(tech)}
                aria-pressed={isActive}
                className={`min-h-[30px] px-2.5 py-1 rounded-md text-xs border transition whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                    : "bg-black/25 border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {tech}
              </button>
            );
          })}

          {customSelectedTech.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => onToggleTechStack(tech)}
              aria-pressed="true"
              className="min-h-[30px] px-2.5 py-1 rounded-md text-xs border bg-blue-500/20 border-blue-500/40 text-blue-300 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <span>{tech}</span>
              <FiX className="w-3 h-3" />
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-56 shrink-0">
          <PrimaryInput
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={handleTechKeyDown}
            placeholder="Фильтр по технологии..."
            aria-label="Добавить технологию в фильтр"
            className="w-full bg-black/25 border border-white/10 rounded-lg pl-2.5 pr-8 py-1.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
          />
          <button
            type="button"
            onClick={handleAddTech}
            disabled={!techInput.trim()}
            aria-label="Добавить фильтр по технологии"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 text-gray-500 hover:text-blue-400 disabled:opacity-30 cursor-pointer"
          >
            <FiPlus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Active Filter Status */}
      {hasActiveFilters && (
        <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
          <span className="text-gray-400 tabular-nums">
            Найдено: {totalItems}
          </span>
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition cursor-pointer"
          >
            <FiX className="w-3.5 h-3.5" />
            <span>Сбросить фильтры</span>
          </button>
        </div>
      )}
    </div>
  );
};

"use client";

import { useState, type KeyboardEvent } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiExternalLink,
  FiGithub,
  FiLoader,
  FiPlus,
  FiSearch,
  FiUser,
  FiX,
} from "react-icons/fi";
import type { IdeaSortField, IdeaSortOrder } from "@/api/ideas/types";
import ComboBox from "@/components/ui/inputs/ComboBox";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import { IDEA_CATEGORIES, IDEA_TECH_PRESETS } from "./constants";

const IDEA_CATEGORY_OPTIONS = [
  { value: "", label: "Все категории" },
  ...IDEA_CATEGORIES.map((cat) => ({ value: cat, label: cat })),
];

const IDEA_RATING_OPTIONS = [
  { value: "0", label: "Любой рейтинг" },
  { value: "4", label: "От 4 ★ и выше" },
  { value: "3", label: "От 3 ★ и выше" },
  { value: "2", label: "От 2 ★ и выше" },
];

const IDEA_SORT_OPTIONS: { value: IdeaSortField; label: string }[] = [
  { value: "createdAt", label: "По дате" },
  { value: "averageRating", label: "По рейтингу" },
  { value: "ratingsCount", label: "По оценкам" },
  { value: "title", label: "По названию" },
];

interface IdeasFiltersProps {
  searchInput: string;
  debouncedSearch: string;
  onSearchChange: (value: string) => void;

  category: string;
  onCategoryChange: (value: string) => void;

  minRating: number;
  onMinRatingChange: (value: number) => void;

  sortBy: IdeaSortField;
  onSortByChange: (value: IdeaSortField) => void;

  sortOrder: IdeaSortOrder;
  onSortOrderToggle: () => void;

  techStack: string[];
  onToggleTech: (tech: string) => void;
  onAddCustomTech: (tech: string) => void;

  onlyMine: boolean;
  onToggleOnlyMine: () => void;

  hasGithub: boolean;
  onToggleHasGithub: () => void;

  hasLiveUrl: boolean;
  onToggleHasLiveUrl: () => void;

  hasActiveFilters: boolean;
  totalItems: number;
  onClearFilters: () => void;
}

export const IdeasFilters = ({
  searchInput,
  debouncedSearch,
  onSearchChange,
  category,
  onCategoryChange,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderToggle,
  techStack,
  onToggleTech,
  onAddCustomTech,
  onlyMine,
  onToggleOnlyMine,
  hasGithub,
  onToggleHasGithub,
  hasLiveUrl,
  onToggleHasLiveUrl,
  hasActiveFilters,
  totalItems,
  onClearFilters,
}: IdeasFiltersProps) => {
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

  const customTech = techStack.filter(
    (tech) => !(IDEA_TECH_PRESETS as readonly string[]).includes(tech),
  );

  return (
    <div className="bg-[var(--card-primary)] border border-[var(--border-card)] rounded-2xl p-4 space-y-3">
      {/* Row 1: Search, Category, Min Rating, Sort */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <div className="relative lg:col-span-5">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none z-10" />
          <PrimaryInput
            type="text"
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по названию или описанию..."
            aria-label="Поиск по идеям"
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
          data={IDEA_CATEGORY_OPTIONS}
          value={{ category }}
          onChange={(patch) => onCategoryChange(patch.category ?? "")}
          fieldName="category"
          placeholder="Все категории"
          className="lg:col-span-2"
        />

        <ComboBox
          data={IDEA_RATING_OPTIONS}
          value={{ minRating: String(minRating) }}
          onChange={(patch) => onMinRatingChange(Number(patch.minRating ?? 0))}
          fieldName="minRating"
          placeholder="Любой рейтинг"
          className="lg:col-span-2"
        />

        <div className="flex items-center gap-2 lg:col-span-3">
          <ComboBox
            data={IDEA_SORT_OPTIONS}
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

      {/* Row 2: Quick Toggle Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggleOnlyMine}
          aria-pressed={onlyMine}
          className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            onlyMine
              ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
              : "bg-black/25 border-white/10 text-gray-300 hover:bg-white/[0.05]"
          }`}
        >
          <FiUser className="w-3.5 h-3.5" />
          <span>Мои идеи</span>
        </button>

        <button
          type="button"
          onClick={onToggleHasGithub}
          aria-pressed={hasGithub}
          className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            hasGithub
              ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
              : "bg-black/25 border-white/10 text-gray-300 hover:bg-white/[0.05]"
          }`}
        >
          <FiGithub className="w-3.5 h-3.5" />
          <span>Есть GitHub</span>
        </button>

        <button
          type="button"
          onClick={onToggleHasLiveUrl}
          aria-pressed={hasLiveUrl}
          className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
            hasLiveUrl
              ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
              : "bg-black/25 border-white/10 text-gray-300 hover:bg-white/[0.05]"
          }`}
        >
          <FiExternalLink className="w-3.5 h-3.5" />
          <span>Есть Live Demo</span>
        </button>
      </div>

      {/* Row 3: Tech Stack Chips & Custom Input */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-gray-500 mr-1">Стек:</span>
          {IDEA_TECH_PRESETS.map((tech) => {
            const isActive = techStack.includes(tech);
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onToggleTech(tech)}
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

          {customTech.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => onToggleTech(tech)}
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
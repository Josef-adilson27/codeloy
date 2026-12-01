// VotingFilters.tsx
import {
  FiSearch,
  FiLoader,
  FiArrowUp,
  FiArrowDown,
  FiX,
  FiPlus,
  FiUser,
} from "react-icons/fi";
import { useState, KeyboardEvent } from "react";
import { VotingProjectStatus } from "@/api/project-votes_api/types/types";

type SortField = "votes" | "createdAt" | "updatedAt" | "name";
type SortOrder = "asc" | "desc";

interface VotingFiltersProps {
  searchInput: string;
  debouncedSearch: string;
  onSearchChange: (value: string) => void;

  status: VotingProjectStatus | undefined;
  onStatusChange: (status: VotingProjectStatus | undefined) => void;

  sortBy: SortField;
  onSortByChange: (sortBy: SortField) => void;

  sortOrder: SortOrder;
  onSortOrderToggle: () => void;

  techStack: string[];
  availableTechStack: string[];
  onToggleTechStack: (tech: string) => void;
  onAddCustomTech: (tech: string) => void;

  onlyMine: boolean;
  onToggleOnlyMine: () => void;

  hasActiveFilters: string | boolean;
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
  availableTechStack,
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
    if (techStack.includes(trimmed)) {
      setTechInput("");
      return;
    }
    onAddCustomTech(trimmed);
    setTechInput("");
  };

  const handleTechKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTech();
    }
  };

  // Технологии, добавленные вручную и отсутствующие в стандартном списке —
  // тоже нужно показать как чипы, иначе выбранный фильтр будет "невидимым"
  const customSelectedTech = techStack.filter(
    (t) => !availableTechStack.includes(t),
  );

  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-4 space-y-3">
      <div className="flex flex-col md:flex-row gap-3">
        {/* Поиск с debounce */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по названию проекта..."
            className="
              w-full bg-gray-900/60 border border-gray-700/40 rounded-lg
              pl-9 pr-3 py-2 text-sm text-gray-200 placeholder-gray-500
              focus:outline-none focus:border-blue-500/50 transition
            "
          />
          {searchInput !== debouncedSearch && (
            <FiLoader className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 animate-spin" />
          )}
        </div>

        {/* Статус */}
        <select
          value={status ?? ""}
          onChange={(e) =>
            onStatusChange((e.target.value as VotingProjectStatus) || undefined)
          }
          className="
            bg-gray-900/60 border border-gray-700/40 rounded-lg
            px-3 py-2 text-sm text-gray-200
            focus:outline-none focus:border-blue-500/50 transition
          "
        >
          <option value="">Все статусы</option>
          <option value="OPEN_FOR_TEAMLEAD">Есть тимлид</option>
          <option value="PICKED_BY_TEAMLEAD">Нет тимлида</option>
          <option value="ARCHIVED">Архив</option>
        </select>

        {/* Сортировка */}
        <select
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value as SortField)}
          className="
            bg-gray-900/60 border border-gray-700/40 rounded-lg
            px-3 py-2 text-sm text-gray-200
            focus:outline-none focus:border-blue-500/50 transition
          "
        >
          <option value="votes">По голосам</option>
          <option value="createdAt">По дате создания</option>
          <option value="updatedAt">По обновлению</option>
          <option value="name">По названию</option>
        </select>

        <button
          onClick={onSortOrderToggle}
          title={sortOrder === "asc" ? "По возрастанию" : "По убыванию"}
          className="
            px-3 py-2 rounded-lg bg-gray-900/60 border border-gray-700/40
            text-gray-300 hover:bg-gray-700/40 transition
          "
        >
          {sortOrder === "asc" ? (
            <FiArrowUp className="w-4 h-4" />
          ) : (
            <FiArrowDown className="w-4 h-4" />
          )}
        </button>

        {/* Только мои проекты (по initiatorId) */}
        <button
          onClick={onToggleOnlyMine}
          className={`
            px-3 py-2 rounded-lg text-sm border transition flex items-center gap-1.5 whitespace-nowrap
            ${
              onlyMine
                ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                : "bg-gray-900/60 border-gray-700/40 text-gray-300 hover:bg-gray-700/40"
            }
          `}
        >
          <FiUser className="w-4 h-4" />
          Мои проекты
        </button>
      </div>

      {/* Фильтр по стеку — теги-переключатели + свободный ввод */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-xs text-gray-500 mr-1">Стек:</span>
          {availableTechStack.map((tech) => {
            const isActive = techStack.includes(tech);
            return (
              <button
                key={tech}
                onClick={() => onToggleTechStack(tech)}
                className={`
                  px-2.5 py-1 rounded-md text-xs border transition
                  ${
                    isActive
                      ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                      : "bg-gray-900/40 border-gray-700/30 text-gray-400 hover:border-gray-600/50"
                  }
                `}
              >
                {tech}
              </button>
            );
          })}

          {/* Технологии, добавленные вручную и не входящие в стандартный список */}
          {customSelectedTech.map((tech) => (
            <button
              key={tech}
              onClick={() => onToggleTechStack(tech)}
              className="
                px-2.5 py-1 rounded-md text-xs border transition
                bg-blue-500/20 border-blue-500/40 text-blue-300
                flex items-center gap-1
              "
            >
              {tech}
              <FiX className="w-3 h-3" />
            </button>
          ))}
        </div>

        {/* Свободный ввод произвольной технологии */}
        <div className="relative max-w-xs">
          <input
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={handleTechKeyDown}
            placeholder="Добавить технологию (Enter)..."
            className="
              w-full bg-gray-900/40 border border-gray-700/30 rounded-md
              pl-2.5 pr-8 py-1.5 text-xs text-gray-300 placeholder-gray-500
              focus:outline-none focus:border-blue-500/50 transition
            "
          />
          <button
            onClick={handleAddTech}
            disabled={!techInput.trim()}
            className="
              absolute right-1.5 top-1/2 -translate-y-1/2
              text-gray-500 hover:text-blue-400 transition
              disabled:opacity-30 disabled:cursor-not-allowed
            "
          >
            <FiPlus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center justify-between pt-1 border-t border-gray-700/20">
          <span className="text-xs text-gray-500">Найдено: {totalItems}</span>
          <button
            onClick={onClearFilters}
            className="text-xs text-gray-500 hover:text-gray-300 transition flex items-center gap-1"
          >
            <FiX className="w-3 h-3" />
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  );
};

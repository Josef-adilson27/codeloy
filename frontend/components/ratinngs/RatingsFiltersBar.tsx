"use client";
import { FiArrowDown, FiArrowUp, FiCheckCircle } from "react-icons/fi";
import { SEARCH_TECH_FILTERS } from "@/constants/technologies";
import {
  DEVELOPER_ROLE_FILTERS,
  EXPERIENCE_FILTER_OPTIONS,
  LEVEL_FILTER_OPTIONS,
  SORT_OPTIONS,
  type DeveloperLevelFilter,
  type DeveloperSpecialtyRole,
  type RatingsMinExperience,
  type RatingsSortBy,
  type RatingsSortOrder,
  type RatingsTabRole,
} from "./types";
import { FiltersLayout } from "../common/layouts/FiltersLayout";

import PrimaryComboBox from "../ui/selects/PrimaryComboBox";

interface RatingsFiltersBarProps {
  activeTab: RatingsTabRole;
  searchQuery: string;
  onSearchChange: (value: string) => void;

  levelFilter: DeveloperLevelFilter;
  onLevelChange: (level: DeveloperLevelFilter) => void;
  sortBy: RatingsSortBy;
  onSortChange: (sort: RatingsSortBy) => void;
  sortOrder: RatingsSortOrder;
  onSortOrderToggle: () => void;
  minExperience: RatingsMinExperience;
  onMinExperienceChange: (value: RatingsMinExperience) => void;
  onlyAvailable: boolean;
  onToggleOnlyAvailable: () => void;
  selectedTechs: string[];
  onToggleTech: (tech: string) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  totalItems?: number;
}

const RATINGS_TECH_PRESETS = SEARCH_TECH_FILTERS.slice(0, 12);

export const RatingsFiltersBar = ({
  activeTab,
  searchQuery,
  onSearchChange,
  levelFilter,
  onLevelChange,
  sortBy,
  onSortChange,
  sortOrder,
  onSortOrderToggle,
  minExperience,
  onMinExperienceChange,
  selectedTechs,
  onToggleTech,
  hasActiveFilters,
  onResetFilters,
  totalItems = 0,
}: RatingsFiltersBarProps) => {
  return (
    <FiltersLayout
      searchInput={searchQuery}
      onSearchChange={onSearchChange}
      searchPlaceholder="Поиск по имени, специализации, стеку или городу..."
      searchAriaLabel="Поиск по рейтингу"
      selects={
        <>
          <PrimaryComboBox
            data={SORT_OPTIONS}
            value={{ sortBy }}
            onChange={(e) => {
              if (e.sortBy) onSortChange(e.sortBy as RatingsSortBy);
            }}
            fieldName="sortBy"
            placeholder="Сортировка"
            className="flex-1 min-w-0"
          />

          <PrimaryComboBox
            data={LEVEL_FILTER_OPTIONS}
            value={{ levelFilter }}
            onChange={(e) => {
              if (e.levelFilter) {
                onLevelChange(e.levelFilter as DeveloperLevelFilter);
              }
            }}
            fieldName="levelFilter"
            placeholder="Все уровни"
            className="flex-1 min-w-[130px]"
          />

          {activeTab == "DEVELOPER" && (
            <PrimaryComboBox
              data={EXPERIENCE_FILTER_OPTIONS}
              value={{ minExperience }}
              onChange={(e) => {
                if (e.minExperience !== undefined) {
                  onMinExperienceChange(
                    e.minExperience as RatingsMinExperience,
                  );
                }
              }}
              fieldName="minExperience"
              placeholder="Любой опыт"
              className="flex-1 min-w-[135px]"
            />
          )}
          <button
            type="button"
            onClick={onSortOrderToggle}
            aria-label={
              sortOrder === "desc"
                ? "Сначала выше (по убыванию)"
                : "Сначала ниже (по возрастанию)"
            }
            title={
              sortOrder === "desc"
                ? "По убыванию (нажмите для изменения)"
                : "По возрастанию (нажмите для изменения)"
            }
            className="h-[42px] w-[42px] shrink-0 flex items-center justify-center rounded-xl border border-gray-700 bg-gray-900/60 text-gray-300 hover:text-white hover:bg-gray-800/60 hover:border-gray-600 transition cursor-pointer"
          >
            {sortOrder === "desc" ? (
              <FiArrowDown className="w-4 h-4 text-blue-400" />
            ) : (
              <FiArrowUp className="w-4 h-4 text-blue-400" />
            )}
          </button>
        </>
      }
      toggles={<></>}
      chipsLabel="Стек:"
      presetChips={RATINGS_TECH_PRESETS}
      selectedChips={selectedTechs}
      onToggleChip={onToggleTech}
      onAddCustomChip={onToggleTech}
      chipInputPlaceholder="Добавить технологию..."
      chipAddAriaLabel="Добавить фильтр по технологии"
      hasActiveFilters={hasActiveFilters}
      totalItems={totalItems}
      onClearFilters={onResetFilters}
    />
  );
};
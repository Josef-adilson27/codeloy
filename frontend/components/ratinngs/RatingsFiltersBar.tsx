"use client";
import { FiArrowDown, FiArrowUp, FiCode } from "react-icons/fi";
import { TECHNOLOGIES_WITH_ICONS } from "@/components/project_create/constants";
import {
  EXPERIENCE_FILTER_OPTIONS,
  LEVEL_FILTER_OPTIONS,
  SORT_OPTIONS,
  type DeveloperLevelFilter,
  type RatingsMinExperience,
  type RatingsSortBy,
  type RatingsSortOrder,
  type RatingsTabRole,
} from "./types";
import { FiltersLayout } from "../common/layouts/FiltersLayout";

import PrimaryComboBox from "../ui/selects/PrimaryComboBox";
import PrimarySearchSelect from "../ui/selects/PrimarySearchSelect";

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
  const handleTechChange = (next?: string[]) => {
    const nextList = next ?? [];
    const nextKeys = new Set(nextList.map((v) => v.trim().toLowerCase()));
    const prevKeys = new Set(selectedTechs.map((v) => v.trim().toLowerCase()));

    for (const item of selectedTechs) {
      if (!nextKeys.has(item.trim().toLowerCase())) {
        onToggleTech(item);
      }
    }
    for (const item of nextList) {
      if (!prevKeys.has(item.trim().toLowerCase())) {
        onToggleTech(item);
      }
    }
  };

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

          <PrimarySearchSelect
            multiple
            searchable
            caseInsensitive
            labelIcon={<FiCode className="w-4 h-4" />}
            options={TECHNOLOGIES_WITH_ICONS}
            value={selectedTechs}
            onChange={handleTechChange}
            placeholder="Все технологии"
            allOptionLabel="Все технологии"
            searchPlaceholder="Найти технологию..."
            emptyText="Технологии не найдены"
            className="flex-1 min-w-[160px]"
          />

   
        </>
      }
      toggles={<></>}
      chipsLabel=""
      presetChips={[]}
      selectedChips={[]}
      onToggleChip={() => {}}
      onAddCustomChip={() => {}}
      chipInputPlaceholder=""
      chipAddAriaLabel=""
      hasActiveFilters={hasActiveFilters}
      totalItems={totalItems}
      onClearFilters={onResetFilters}
    />
  );
};
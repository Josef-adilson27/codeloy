"use client";

import { FiRotateCcw, FiSearch } from "react-icons/fi";
import {
  LEVEL_FILTER_OPTIONS,
  SORT_OPTIONS,
  type DeveloperLevelFilter,
  type DeveloperSpecialtyRole,
  type RatingsSortBy,
  type RatingsTabRole,
} from "./types";
import { FiltersLayout } from "../common/layouts/FiltersLayout";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";

interface RatingsFiltersBarProps {
  activeTab: RatingsTabRole;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  developerRole: DeveloperSpecialtyRole;
  onDeveloperRoleChange: (role: DeveloperSpecialtyRole) => void;
  roleCounts: Record<DeveloperSpecialtyRole, number>;
  levelFilter: DeveloperLevelFilter;
  onLevelChange: (level: DeveloperLevelFilter) => void;
  sortBy: RatingsSortBy;
  onSortChange: (sort: RatingsSortBy) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  totalItems?: number;
}

export const RatingsFiltersBar = ({
  searchQuery,
  onSearchChange,
  levelFilter,
  onLevelChange,
  sortBy,
  onSortChange,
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
      chipsLabel=""
      presetChips={[]}
      selectedChips={[]}
      onToggleChip={() => {}}
      onAddCustomChip={() => {}}
      chipInputPlaceholder="Добавить фильтр..."
      chipAddAriaLabel="Добавить фильтр"
      totalItems={totalItems}
      selects={
        <>
          <PrimaryComboBox
            data={SORT_OPTIONS}
            value={{ status: status ?? "" }}
            onChange={(e) => onSortChange(e.status as RatingsSortBy)}
            fieldName="status"
            placeholder="Все статусы"
            className="w-100"
          />


          <PrimaryComboBox
            data={LEVEL_FILTER_OPTIONS}
            value={{ levelFilter: levelFilter ?? "" }}
            onChange={(e) => onLevelChange(e.levelFilter as DeveloperLevelFilter)}
            fieldName="levelFilter"
            placeholder="Все статусы"
            className="w-100"
          />
        </>
      }
      toggles={<></>}
      hasActiveFilters={hasActiveFilters}
      onClearFilters={onResetFilters}
    />
  );
};

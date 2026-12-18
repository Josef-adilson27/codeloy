"use client";

import { useState, type KeyboardEvent } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiLoader,
  FiPlus,
  FiRotateCcw,
  FiSearch,
  FiUser,
  FiX,
} from "react-icons/fi";
import type { VotingProjectStatus } from "@/api/project-votes/types";


import { VOTE_TECH_PRESETS } from "./constants";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";

import { FilterToggleButton } from "../common/layouts/FilterToggleButton";
import { FiltersLayout } from "../common/layouts/FiltersLayout";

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
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  techStack,
  availableTechStack = VOTE_TECH_PRESETS,
  onToggleTechStack,
  onAddCustomTech,
  onlyMine,
  onToggleOnlyMine,
  hasActiveFilters,
  totalItems,
  onClearFilters,
}: VotingFiltersProps) => (
  <FiltersLayout
    searchInput={searchInput}
    onSearchChange={onSearchChange}
    searchPlaceholder="Поиск по названию или описанию..."
    searchAriaLabel="Поиск по заявкам"
    selects={
      <>
        <PrimaryComboBox
          data={VOTE_STATUS_OPTIONS}
          value={{ status: status ?? "" }}
          onChange={(patch) =>
            onStatusChange((patch.status as VotingProjectStatus) || undefined)
          }
          fieldName="status"
          placeholder="Все статусы"
          className="flex-1"
        />
        <PrimaryComboBox
          data={VOTE_SORT_OPTIONS}
          value={{ sortBy }}
          onChange={(patch) => {
            if (patch.sortBy) onSortByChange(patch.sortBy);
          }}
          fieldName="sortBy"
          placeholder="Сортировка"
          className="flex-1"
        />
      </>
    }
    toggles={
      <FilterToggleButton
        active={onlyMine}
        onClick={onToggleOnlyMine}
        icon={<FiUser className="w-3.5 h-3.5" />}
        label="Мои заявки"
      />
    }
    chipsLabel="Стек:"
    presetChips={availableTechStack}
    selectedChips={techStack}
    onToggleChip={onToggleTechStack}
    onAddCustomChip={onAddCustomTech}
    chipInputPlaceholder="Фильтр по технологии..."
    chipAddAriaLabel="Добавить фильтр по технологии"
    hasActiveFilters={hasActiveFilters}
    totalItems={totalItems}
    onClearFilters={onClearFilters}
  />
);

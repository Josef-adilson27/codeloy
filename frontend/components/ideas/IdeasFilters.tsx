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

import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { IDEA_CATEGORIES, IDEA_TECH_PRESETS } from "./constants";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";

import { FilterToggleButton } from "../common/layouts/FilterToggleButton";
import { FiltersLayout } from "../common/layouts/FiltersLayout";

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
  onSearchChange,
  category,
  onCategoryChange,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortByChange,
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
}: IdeasFiltersProps) => (
  <FiltersLayout
    searchInput={searchInput}
    onSearchChange={onSearchChange}
    searchPlaceholder="Поиск по названию или описанию..."
    searchAriaLabel="Поиск по идеям"
    selects={
      <>
        <PrimaryComboBox
          data={IDEA_CATEGORY_OPTIONS}
          value={{ category }}
          onChange={(patch) => onCategoryChange(patch.category ?? "")}
          fieldName="category"
          placeholder="Все категории"
          className="flex-1"
        />
        <PrimaryComboBox
          data={IDEA_RATING_OPTIONS}
          value={{ minRating: String(minRating) }}
          onChange={(patch) => onMinRatingChange(Number(patch.minRating ?? 0))}
          fieldName="minRating"
          placeholder="Любой рейтинг"
          className="flex-1"
        />
        <PrimaryComboBox
          data={IDEA_SORT_OPTIONS}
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
      <>
        <FilterToggleButton
          active={onlyMine}
          onClick={onToggleOnlyMine}
          icon={<FiUser className="w-3.5 h-3.5" />}
          label="Мои идеи"
        />
        <FilterToggleButton
          active={hasGithub}
          onClick={onToggleHasGithub}
          icon={<FiGithub className="w-3.5 h-3.5" />}
          label="Есть GitHub"
        />
        <FilterToggleButton
          active={hasLiveUrl}
          onClick={onToggleHasLiveUrl}
          icon={<FiExternalLink className="w-3.5 h-3.5" />}
          label="Есть Live Demo"
        />
      </>
    }
    chipsLabel="Стек:"
    presetChips={IDEA_TECH_PRESETS}
    selectedChips={techStack}
    onToggleChip={onToggleTech}
    onAddCustomChip={onAddCustomTech}
    chipInputPlaceholder="Фильтр по технологии..."
    chipAddAriaLabel="Добавить фильтр по технологии"
    hasActiveFilters={hasActiveFilters}
    totalItems={totalItems}
    onClearFilters={onClearFilters}
  />
);

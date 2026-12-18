"use client";

import { useState, type KeyboardEvent } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiFileText,
  FiLoader,
  FiPlus,
  FiSearch,
  FiUser,
  FiX,
} from "react-icons/fi";
import type { ArticleSortField, ArticleSortOrder } from "@/api/articles/types";

import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { ARTICLE_CATEGORIES, ARTICLE_TAG_PRESETS } from "./constants";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";

import { FilterToggleButton } from "../common/layouts/FilterToggleButton";
import { FiltersLayout } from "../common/layouts/FiltersLayout";

const ARTICLE_CATEGORY_OPTIONS = [
  { value: "", label: "Все категории" },
  ...ARTICLE_CATEGORIES.map((cat) => ({ value: cat, label: cat })),
];

const ARTICLE_SORT_OPTIONS: { value: ArticleSortField; label: string }[] = [
  { value: "createdAt", label: "По дате" },
  { value: "likesCount", label: "По популярности" },
  { value: "readTimeMinutes", label: "По времени чтения" },
  { value: "title", label: "По заголовку" },
];

interface ArticlesFiltersProps {
  searchInput: string;
  debouncedSearch: string;
  onSearchChange: (value: string) => void;

  category: string;
  onCategoryChange: (value: string) => void;

  sortBy: ArticleSortField;
  onSortByChange: (value: ArticleSortField) => void;

  sortOrder: ArticleSortOrder;
  onSortOrderToggle: () => void;

  tags: string[];
  onToggleTag: (tag: string) => void;
  onAddCustomTag: (tag: string) => void;

  onlyMine: boolean;
  onToggleOnlyMine: () => void;

  onlyDrafts: boolean;
  onToggleOnlyDrafts: () => void;

  hasActiveFilters: boolean;
  totalItems: number;
  onClearFilters: () => void;
}

export const ArticlesFilters = ({
  searchInput,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortByChange,
  tags,
  onToggleTag,
  onAddCustomTag,
  onlyMine,
  onToggleOnlyMine,
  onlyDrafts,
  onToggleOnlyDrafts,
  hasActiveFilters,
  totalItems,
  onClearFilters,
}: ArticlesFiltersProps) => (
  <FiltersLayout
    searchInput={searchInput}
    onSearchChange={onSearchChange}
    searchPlaceholder="Поиск по заголовку, анонсу или тексту статьи..."
    searchAriaLabel="Поиск по статьям"
    selects={
      <>
        <PrimaryComboBox
          label=""
          data={ARTICLE_CATEGORY_OPTIONS}
          value={{ category }}
          onChange={(patch) => onCategoryChange(patch.category ?? "")}
          fieldName="category"
          placeholder="Все категории"
          className="flex-1"
        />
        <PrimaryComboBox
          label=""
          data={ARTICLE_SORT_OPTIONS}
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
          label="Мои статьи"
        />
        <FilterToggleButton
          active={onlyDrafts}
          onClick={onToggleOnlyDrafts}
          icon={<FiFileText className="w-3.5 h-3.5" />}
          label="Черновики"
          variant="amber"
        />
      </>
    }
    chipsLabel="Теги:"
    presetChips={ARTICLE_TAG_PRESETS}
    selectedChips={tags}
    onToggleChip={onToggleTag}
    onAddCustomChip={onAddCustomTag}
    chipInputPlaceholder="Фильтр по тегу..."
    chipAddAriaLabel="Добавить фильтр по тегу"
    hasActiveFilters={hasActiveFilters}
    totalItems={totalItems}
    onClearFilters={onClearFilters}
  />
);

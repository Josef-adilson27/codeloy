"use client";

import { FiCode, FiFileText, FiUser } from "react-icons/fi";
import type { ArticleSortField, ArticleSortOrder } from "@/api/articles/types";
import { TECHNOLOGIES_WITH_ICONS } from "@/components/project_create/constants";

import { ARTICLE_CATEGORIES } from "./constants";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";
import PrimarySearchSelect from "../ui/selects/PrimarySearchSelect";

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
  onlyMine,
  onToggleOnlyMine,
  onlyDrafts,
  onToggleOnlyDrafts,
  hasActiveFilters,
  totalItems,
  onClearFilters,
}: ArticlesFiltersProps) => {
  const handleTagsChange = (next?: string[]) => {
    const nextList = next ?? [];
    const nextKeys = new Set(nextList.map((v) => v.trim().toLowerCase()));
    const prevKeys = new Set(tags.map((v) => v.trim().toLowerCase()));

    for (const item of tags) {
      if (!nextKeys.has(item.trim().toLowerCase())) {
        onToggleTag(item);
      }
    }
    for (const item of nextList) {
      if (!prevKeys.has(item.trim().toLowerCase())) {
        onToggleTag(item);
      }
    }
  };

  return (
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
            className="flex-1 min-w-[140px]"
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
            className="flex-1 min-w-[140px]"
          />
          <PrimarySearchSelect
            multiple
            searchable
            caseInsensitive
            labelIcon={<FiCode className="w-4 h-4" />}
            options={TECHNOLOGIES_WITH_ICONS}
            value={tags}
            onChange={handleTagsChange}
            placeholder="Все теги"
            allOptionLabel="Все теги"
            searchPlaceholder="Найти тег..."
            emptyText="Теги не найдены"
            className="flex-1 min-w-[160px]"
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
      chipsLabel=""
      presetChips={[]}
      selectedChips={[]}
      onToggleChip={() => {}}
      onAddCustomChip={() => {}}
      chipInputPlaceholder=""
      chipAddAriaLabel=""
      hasActiveFilters={hasActiveFilters}
      totalItems={totalItems}
      onClearFilters={onClearFilters}
    />
  );
};

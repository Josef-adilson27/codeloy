"use client";

import { FiCode, FiExternalLink, FiGithub, FiUser } from "react-icons/fi";
import type { IdeaSortField, IdeaSortOrder } from "@/api/ideas/types";
import { TECHNOLOGIES_WITH_ICONS } from "@/components/project_create/constants";

import { IDEA_CATEGORIES } from "./constants";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";
import PrimarySearchSelect from "../ui/selects/PrimarySearchSelect";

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
  const handleTechChange = (next?: string[]) => {
    const nextList = next ?? [];
    const nextKeys = new Set(nextList.map((v) => v.trim().toLowerCase()));
    const prevKeys = new Set(techStack.map((v) => v.trim().toLowerCase()));

    for (const item of techStack) {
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
            className="flex-1 min-w-[135px]"
          />
          <PrimaryComboBox
            data={IDEA_RATING_OPTIONS}
            value={{ minRating: String(minRating) }}
            onChange={(patch) =>
              onMinRatingChange(Number(patch.minRating ?? 0))
            }
            fieldName="minRating"
            placeholder="Любой рейтинг"
            className="flex-1 min-w-[135px]"
          />
          <PrimaryComboBox
            data={IDEA_SORT_OPTIONS}
            value={{ sortBy }}
            onChange={(patch) => {
              if (patch.sortBy) onSortByChange(patch.sortBy);
            }}
            fieldName="sortBy"
            placeholder="Сортировка"
            className="flex-1 min-w-[125px]"
          />
          <PrimarySearchSelect
            multiple
            searchable
            caseInsensitive
            labelIcon={<FiCode className="w-4 h-4" />}
            options={TECHNOLOGIES_WITH_ICONS}
            value={techStack}
            onChange={handleTechChange}
            placeholder="Все технологии"
            allOptionLabel="Все технологии"
            searchPlaceholder="Найти технологию..."
            emptyText="Технологии не найдены"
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

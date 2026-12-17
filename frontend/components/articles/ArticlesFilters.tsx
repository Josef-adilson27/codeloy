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
  debouncedSearch,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderToggle,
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
}: ArticlesFiltersProps) => {
  const [tagInput, setTagInput] = useState("");

  const handleAddTag = () => {
    const trimmed = tagInput.trim();
    if (!trimmed) return;
    onAddCustomTag(trimmed);
    setTagInput("");
  };

  const handleTagKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const customTags = tags.filter(
    (tag) => !(ARTICLE_TAG_PRESETS as readonly string[]).includes(tag),
  );

  return (
    <div className="bg-[var(--card-primary)] border border-[var(--border-card)] rounded-2xl p-4 space-y-3">
      {/* Row 1: Search, Category, Sort */}
      <div className=" flex gap-2">
        <PrimaryInput
          label=""
          type="text"
            startIcon={<FiSearch className="w-4 h-4" />}
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Поиск по заголовку, анонсу или тексту статьи..."
          aria-label="Поиск по статьям"
          className="w-100"
        />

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

      </div>

      {/* Row 2: Quick Toggle Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggleOnlyMine}
          aria-pressed={onlyMine}
          className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
            onlyMine
              ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
              : "bg-black/25 border-white/10 text-gray-300 hover:bg-white/[0.05]"
          }`}
        >
          <FiUser className="w-3.5 h-3.5" />
          <span>Мои статьи</span>
        </button>

        <button
          type="button"
          onClick={onToggleOnlyDrafts}
          aria-pressed={onlyDrafts}
          className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
            onlyDrafts
              ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
              : "bg-black/25 border-white/10 text-gray-300 hover:bg-white/[0.05]"
          }`}
        >
          <FiFileText className="w-3.5 h-3.5" />
          <span>Черновики</span>
        </button>
      </div>

      {/* Row 3: Tag Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-gray-500 mr-1">Теги:</span>
          {ARTICLE_TAG_PRESETS.map((tag) => {
            const isActive = tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onToggleTag(tag)}
                aria-pressed={isActive}
                className={`min-h-[30px] px-2.5 py-1 rounded-md text-xs border transition cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                    : "bg-black/25 border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {tag}
              </button>
            );
          })}

          {customTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onToggleTag(tag)}
              aria-pressed="true"
              className="min-h-[30px] px-2.5 py-1 rounded-md text-xs border bg-blue-500/20 border-blue-500/40 text-blue-300 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>{tag}</span>
              <FiX className="w-3 h-3" />
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-56 shrink-0">
          <PrimaryInput
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="Фильтр по тегу..."
            className="w-full bg-black/25 border border-white/10 rounded-lg pl-2.5 pr-8 py-1.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
          />
          <button
            type="button"
            onClick={handleAddTag}
            disabled={!tagInput.trim()}
            aria-label="Добавить фильтр по тегу"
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

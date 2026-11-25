"use client";

import type { ReactNode } from "react";
import { FiFilter, FiSearch, FiX } from "react-icons/fi";

export interface SortOption {
  value: string;
  label: string;
}

interface AdminSearchToolbarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  sortValue: string;
  sortOptions: SortOption[];
  onSortChange: (value: string) => void;
  isFiltersOpen: boolean;
  onToggleFilters: () => void;
  activeFilterCount: number;
  onResetFilters: () => void;
  children?: ReactNode;
}

export const AdminSearchToolbar = ({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  sortValue,
  sortOptions,
  onSortChange,
  isFiltersOpen,
  onToggleFilters,
  activeFilterCount,
  onResetFilters,
  children,
}: AdminSearchToolbarProps) => {
  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row gap-2.5">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-9 py-2.5 bg-[var(--card-primary)] border border-[var(--border-card)] rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-colors"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Очистить поиск"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort & Filter Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={sortValue}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Сортировка"
            className="px-3 py-2.5 bg-[var(--card-primary)] border border-[var(--border-card)] rounded-xl text-sm text-gray-200 focus:outline-none focus:border-blue-500/60 cursor-pointer"
          >
            {sortOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-[#16181f] text-gray-200"
              >
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onToggleFilters}
            className={`px-3.5 py-2.5 rounded-xl border text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isFiltersOpen || activeFilterCount > 0
                ? "bg-blue-600/15 border-blue-500/40 text-white"
                : "bg-[var(--card-primary)] border-[var(--border-card)] text-gray-300 hover:text-white"
            }`}
          >
            <FiFilter className="w-4 h-4" />
            <span>Фильтры</span>
            {activeFilterCount > 0 && (
              <span className="text-xs font-mono tabular-nums text-blue-300">
                ({activeFilterCount})
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/[0.04] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Сбросить
            </button>
          )}
        </div>
      </div>

      {isFiltersOpen && children && (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 space-y-4">
          {children}
        </div>
      )}
    </div>
  );
};

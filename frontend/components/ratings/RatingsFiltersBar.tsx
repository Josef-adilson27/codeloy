"use client";

import { FiRotateCcw, FiSearch } from "react-icons/fi";
import {
  DEVELOPER_ROLE_FILTERS,
  LEVEL_FILTER_OPTIONS,
  SORT_OPTIONS,
  type DeveloperLevelFilter,
  type DeveloperSpecialtyRole,
  type RatingsSortBy,
  type RatingsTabRole,
} from "./types";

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
}

export const RatingsFiltersBar = ({
  activeTab,
  searchQuery,
  onSearchChange,
  developerRole,
  onDeveloperRoleChange,
  roleCounts,
  levelFilter,
  onLevelChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onResetFilters,
}: RatingsFiltersBarProps) => {
  return (
    <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-4 sm:p-5 space-y-4">
      {/* Search & Sort Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по имени, специализации, стеку или городу..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as RatingsSortBy)}
            aria-label="Сортировка рейтинга"
            className="px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-gray-200 focus:outline-none focus:border-blue-500/60 cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className="bg-[#16181f] text-gray-200"
              >
                {opt.label}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-gray-300 hover:text-white hover:border-white/20 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FiRotateCcw className="w-3.5 h-3.5" />
              Сбросить
            </button>
          )}
        </div>
      </div>

      {/* Client-side Developer Role Filters */}
      {activeTab === "DEVELOPER" && (
        <div className="space-y-2 pt-3 border-t border-white/[0.06]">
          <p className="text-xs font-medium text-gray-400">
            Роль разработчика
          </p>
          <div className="flex flex-wrap gap-1.5">
            {DEVELOPER_ROLE_FILTERS.map((roleOpt) => {
              const isActive = developerRole === roleOpt.value;
              const count = roleCounts[roleOpt.value] ?? 0;
              return (
                <button
                  key={roleOpt.value}
                  type="button"
                  onClick={() => onDeveloperRoleChange(roleOpt.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "bg-blue-600/20 border-blue-500/50 text-white"
                      : "bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white hover:border-white/20"
                  }`}
                >
                  <span>{roleOpt.label}</span>
                  <span
                    className={`tabular-nums text-[11px] ${
                      isActive ? "text-blue-200" : "text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Client-side Level Filters */}
      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/[0.06]">
        <span className="text-xs font-medium text-gray-400 mr-1">Уровень:</span>
        {LEVEL_FILTER_OPTIONS.map((lvl) => {
          const isActive = levelFilter === lvl.value;
          return (
            <button
              key={lvl.value}
              type="button"
              onClick={() => onLevelChange(lvl.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? "bg-blue-600/20 border-blue-500/50 text-white"
                  : "bg-white/[0.02] border-white/[0.08] text-gray-400 hover:text-white hover:border-white/20"
              }`}
            >
              {lvl.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

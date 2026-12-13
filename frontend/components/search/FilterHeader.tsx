// components/filters/FilterHeader.tsx
import { memo } from 'react';
import { FiChevronDown, FiFilter, FiRotateCcw } from 'react-icons/fi';

interface FilterHeaderProps {
  activeFiltersCount: number;
  isExpanded: boolean;
  onToggle: () => void;
  onClear?: () => void;
  hasActiveFilters?: boolean;
  subtitle?: string;
}

export const FilterHeader = memo(({ 
  activeFiltersCount, 
  isExpanded, 
  onToggle,
  onClear,
  hasActiveFilters = false,
  subtitle = "Найдите нужных пользователей или проекты",
}: FilterHeaderProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0"
        >
          <FiFilter className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-white text-base sm:text-lg leading-tight">
              Фильтры
            </h3>
            {activeFiltersCount > 0 && (
              <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 text-xs font-medium rounded-md tabular-nums">
                {activeFiltersCount}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-gray-400 truncate">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 ml-auto">
        {onClear && (
          <button
            type="button"
            onClick={onClear}
            disabled={!hasActiveFilters}
            className="inline-flex items-center justify-center gap-2 h-9 sm:h-10 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-medium bg-gray-800/80 border border-gray-700 text-gray-200 hover:bg-gray-700/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiRotateCcw className="w-4 h-4 shrink-0" />
            <span>Сбросить все</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-label={isExpanded ? "Свернуть фильтры" : "Развернуть фильтры"}
          className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700/80 transition md:hidden cursor-pointer"
        >
          <FiChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </div>
  );
});

FilterHeader.displayName = 'FilterHeader';
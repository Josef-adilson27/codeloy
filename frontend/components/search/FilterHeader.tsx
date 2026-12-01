// components/filters/FilterHeader.tsx
import { memo } from 'react';

interface FilterHeaderProps {
  activeFiltersCount: number;
  isExpanded: boolean;
  onToggle: () => void;
}

export const FilterHeader = memo(({ 
  activeFiltersCount, 
  isExpanded, 
  onToggle 
}: FilterHeaderProps) => {
  return (
    <div className="flex justify-between">
      <div className="flex items-center gap-2">
        <h3 className="font-semibold text-white">Фильтры</h3>
        {activeFiltersCount > 0 && (
          <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full">
            {activeFiltersCount}
          </span>
        )}
      </div>
      <button
        onClick={onToggle}
        className="text-gray-500 hover:text-blue-400 transition lg:hidden"
      >
        {isExpanded ? "Свернуть ▲" : "Развернуть ▼"}
      </button>
    </div>
  );
});

FilterHeader.displayName = 'FilterHeader';
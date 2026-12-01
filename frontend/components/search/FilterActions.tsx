// components/filters/FilterActions.tsx
import { memo } from 'react';
import { FiSearch } from 'react-icons/fi';
import { MdOutlineClose } from 'react-icons/md';
import { PrimaryButton } from '../ui/PrimaryButton';


interface FilterActionsProps {
  onApply: () => void;
  onClear: () => void;
  isLoading: boolean;
  hasActiveFilters: boolean;
}

export const FilterActions = memo(({ 
  onApply, 
  onClear, 
  isLoading,
  hasActiveFilters 
}: FilterActionsProps) => {
  return (
    <div className="flex flex-wrap gap-2 pt-2">
      <PrimaryButton
        onClick={onApply}
        loading={isLoading}
        variant="primary"
        className="flex-1"
      >
        <FiSearch className="w-4 h-4" /> Найти
      </PrimaryButton>
      <PrimaryButton
        onClick={onClear}
        variant="gray_800"
        disabled={!hasActiveFilters}
      >
        <MdOutlineClose className="w-4 h-4" /> Сбросить
      </PrimaryButton>
    </div>
  );
});

FilterActions.displayName = 'FilterActions';
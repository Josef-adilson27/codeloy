// components/filters/StatusFilter.tsx
import { memo, useCallback } from 'react';

interface StatusOption {
  value: string;
  label: string;
  color: string;
}

interface StatusFilterProps {
  options: StatusOption[];
  selectedValue: string | undefined;
  onChange: (value: string | undefined) => void;
  label: string;
}

const StatusButton = memo(({ 
  option, 
  selected, 
  onSelect 
}: { 
  option: StatusOption; 
  selected: boolean; 
  onSelect: (value: string) => void;
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(option.value)}
      className={`px-3 py-1.5 text-xs rounded-lg transition ${
        selected
          ? "bg-blue-600 text-white"
          : "bg-gray-800/50 text-gray-400 hover:bg-gray-700/50"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full inline-block mr-1 bg-${option.color}-500`}
      />
      {option.label}
    </button>
  );
});

StatusButton.displayName = 'StatusButton';

export const StatusFilter = memo(({ 
  options, 
  selectedValue, 
  onChange,
  label 
}: StatusFilterProps) => {
  
  const handleSelect = useCallback((value: string) => {
    onChange(selectedValue === value ? undefined : value);
  }, [selectedValue, onChange]);

  return (
    <div>
      <label className="block text-sm text-gray-400 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <StatusButton
            key={option.value}
            option={option}
            selected={selectedValue === option.value}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
});

StatusFilter.displayName = 'StatusFilter';
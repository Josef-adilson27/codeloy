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

const DOT_COLOR_CLASSES: Record<string, string> = {
  gray: "bg-gray-400",
  green: "bg-emerald-500",
  yellow: "bg-amber-400",
  blue: "bg-blue-500",
};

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
      aria-pressed={selected}
      className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg transition cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
        selected
          ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
          : "bg-gray-800/60 text-gray-300 border border-white/[0.06] hover:bg-gray-700/60 hover:text-white"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full inline-block shrink-0 ${DOT_COLOR_CLASSES[option.color] ?? "bg-gray-400"}`}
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
    if (!value) {
      onChange(undefined);
      return;
    }
    onChange(selectedValue === value ? undefined : value);
  }, [selectedValue, onChange]);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = !option.value
            ? !selectedValue
            : selectedValue === option.value;

          return (
            <StatusButton
              key={option.value || "all"}
              option={option}
              selected={isSelected}
              onSelect={handleSelect}
            />
          );
        })}
      </div>
    </div>
  );
});

StatusFilter.displayName = 'StatusFilter';
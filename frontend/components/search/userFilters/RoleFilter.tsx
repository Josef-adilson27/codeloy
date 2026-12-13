// components/filters/RoleFilter.tsx
import { memo, useCallback } from 'react';

interface RoleOption {
  value: string;
  label: string;
  color?: string;
}

interface RoleFilterProps {
  options: RoleOption[];
  selectedValue: string | undefined;
  onChange: (value: string | undefined) => void;
  label?: string;
}

const RoleButton = memo(({ 
  role, 
  selected, 
  onSelect 
}: { 
  role: RoleOption; 
  selected: boolean; 
  onSelect: (value: string) => void;
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(role.value)}
      aria-pressed={selected}
      className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg transition cursor-pointer whitespace-nowrap ${
        selected
          ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
          : "bg-gray-800/60 text-gray-300 border border-white/[0.06] hover:bg-gray-700/60 hover:text-white"
      }`}
    >
      {role.label}
    </button>
  );
});

RoleButton.displayName = 'RoleButton';

export const RoleFilter = memo(({ 
  options, 
  selectedValue, 
  onChange,
  label = "Роль"
}: RoleFilterProps) => {
  
  const handleSelect = useCallback((value: string) => {
    if (value === "ALL") {
      onChange(undefined);
      return;
    }
    onChange(selectedValue === value ? undefined : value);
  }, [selectedValue, onChange]);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((role) => {
          const isSelected =
            role.value === "ALL"
              ? !selectedValue || selectedValue === "ALL"
              : selectedValue === role.value;

          return (
            <RoleButton
              key={role.value}
              role={role}
              selected={isSelected}
              onSelect={handleSelect}
            />
          );
        })}
      </div>
    </div>
  );
});

RoleFilter.displayName = 'RoleFilter';
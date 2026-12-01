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
      className={`px-3 py-1.5 text-xs rounded-lg transition ${
        selected
          ? "bg-blue-600 text-white"
          : "bg-gray-800/50 text-gray-400 hover:bg-gray-700/50"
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
    onChange(selectedValue === value ? undefined : value);
  }, [selectedValue, onChange]);

  return (
    <div>
      <label className="block text-sm text-gray-400 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((role) => (
          <RoleButton
            key={role.value}
            role={role}
            selected={selectedValue === role.value}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
});

RoleFilter.displayName = 'RoleFilter';
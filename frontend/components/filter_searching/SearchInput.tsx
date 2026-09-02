// components/filters/SearchInput.tsx
import { memo, useCallback } from 'react';
import { FiSearch } from 'react-icons/fi';

interface SearchInputProps {
  value: string | undefined;
  onChange: (value: string) => void;
  onApply: () => void;
  placeholder?: string;
}

export const SearchInput = memo(({ 
  value, 
  onChange, 
  onApply,
  placeholder = "Поиск..." 
}: SearchInputProps) => {
  
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onApply();
    }
  }, [onApply]);

  return (
    <div className="relative">
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
      <input
        type="text"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      />
    </div>
  );
});

SearchInput.displayName = 'SearchInput';
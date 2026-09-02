// components/vacancy/create/VacancyTagsInput.tsx
'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';

type ColorVariant = 'gray' | 'blue' | 'green';

interface VacancyTagsInputProps {
  label: string;
  placeholder: string;
  items: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  color?: ColorVariant;
  required?: boolean;
}

const colorStyles: Record<ColorVariant, string> = {
  gray: 'bg-gray-800/50 border-gray-700 text-gray-300',
  blue: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
  green: 'bg-green-500/10 border-green-500/20 text-green-300',
};

export const VacancyTagsInput = ({
  label,
  placeholder,
  items,
  onAdd,
  onRemove,
  color = 'gray',
  required = false,
}: VacancyTagsInputProps) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (inputValue.trim()) {
        onAdd(inputValue);
        setInputValue('');
      }
    }
  };

  const handleAdd = () => {
    if (inputValue.trim()) {
      onAdd(inputValue);
      setInputValue('');
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">
        {label} {required && '*'}
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex-shrink-0"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {items.map((item, i) => (
          <span
            key={i}
            className={`flex items-center gap-1.5 px-3 py-1 border rounded-full text-sm ${colorStyles[color]}`}
          >
            {item}
            <button
              type="button"
              onClick={() => onRemove(i)}
              className="text-gray-500 hover:text-red-400 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};
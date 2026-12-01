// components/filters/RatingFilter.tsx
import { memo, useCallback } from 'react';

interface RatingFilterProps {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
}

export const RatingFilter = memo(({ 
  value = 0, 
  onChange,
  min = 0,
  max = 5,
  step = 0.5,
  label = "Мин. рейтинг"
}: RatingFilterProps) => {
  
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    onChange(newValue > 0 ? newValue : undefined);
  }, [onChange]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="block text-sm text-gray-400">{label}</label>
        <span className="text-sm font-medium text-white">
          {value || 0}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value || 0}
        onChange={handleChange}
        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
      />
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
    </div>
  );
});

RatingFilter.displayName = 'RatingFilter';
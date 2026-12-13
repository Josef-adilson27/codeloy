"use client";
import { memo, useCallback, useMemo } from 'react';
import { FiStar } from 'react-icons/fi';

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
  label = "Мин. рейтинг",
}: RatingFilterProps) => {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    onChange(newValue > 0 ? newValue : undefined);
  }, [onChange]);

  const ticks = useMemo(
    () => Array.from({ length: max - min + 1 }, (_, i) => min + i),
    [min, max],
  );

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 mb-2">
        <label className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-300">
          <FiStar aria-hidden="true" className="w-4 h-4 text-gray-400 shrink-0" />
          <span>{label}</span>
        </label>
        <span className="inline-flex items-center justify-center min-w-[34px] px-2 py-0.5 rounded-lg bg-gray-900/60 border border-gray-700 text-xs font-semibold text-white tabular-nums">
          {value || 0}
        </span>
      </div>
      <div className="pt-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value || 0}
          onChange={handleChange}
          aria-label={label}
          className="w-full h-2 m-0 p-0 border-0 bg-gray-700 rounded-lg appearance-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:hover:bg-blue-400 [&::-webkit-slider-thumb]:transition-colors [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-blue-500 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:hover:bg-blue-400 [&::-moz-range-thumb]:transition-colors"
        />
        <div className="flex justify-between px-2 text-xs text-gray-400 mt-1.5 select-none">
          {ticks.map((n) => (
            <span key={n} className="w-0 flex justify-center tabular-nums">
              {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
});

RatingFilter.displayName = 'RatingFilter';
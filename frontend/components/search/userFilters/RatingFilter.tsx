"use client";
import { memo, useCallback, useMemo } from "react";
import { FiStar } from "react-icons/fi";

interface RatingFilterProps {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
    className?: string;
}

export const RatingFilter = memo(
  ({
    value = 0,
    onChange,
    min = 0,
    max = 5,
    step = 0.5,
    label = "",
      className
  }: RatingFilterProps) => {
    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = Number(e.target.value);
        onChange(newValue > 0 ? newValue : undefined);
      },
      [onChange],
    );

    const ticks = useMemo(
      () => Array.from({ length: max - min + 1 }, (_, i) => min + i),
      [min, max],
    );

    return (
      <div className={`${className} w-full pt-2`}>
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
    );
  },
);

RatingFilter.displayName = "RatingFilter";

"use client";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import type { ReactNode } from "react";
import { FiSearch, FiX } from "react-icons/fi";

interface FiltersLayoutProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  searchAriaLabel?: string;
  selects: ReactNode;
  toggles?: ReactNode;
  chipsLabel: string;
  presetChips: readonly string[];
  selectedChips: string[];
  onToggleChip: (chip: string) => void;
  onAddCustomChip: (chip: string) => void;
  chipInputPlaceholder: string;
  chipAddAriaLabel: string;
  hasActiveFilters: boolean;
  totalItems: number;
  onClearFilters: () => void;
}

export const FiltersLayout = ({
  searchInput,
  onSearchChange,
  searchPlaceholder,
  searchAriaLabel,
  selects,
  toggles,
  chipsLabel,
  presetChips,
  selectedChips,
  onToggleChip,
  hasActiveFilters,
  totalItems,
  onClearFilters,
}: FiltersLayoutProps) => {
  const customChips = selectedChips.filter(
    (chip) => !presetChips.includes(chip),
  );
  const showChipsRow =
    Boolean(chipsLabel) || presetChips.length > 0 || customChips.length > 0;

  return (
    <div className="bg-[var(--card-primary)] border border-[var(--border-card)] rounded-2xl p-4 space-y-3">
      {/* Row 1: Search & Selects */}
      <div className="flex flex-col lg:flex-row gap-2">
        <PrimaryInput
          type="text"
          startIcon={<FiSearch className="w-4 h-4" />}
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchAriaLabel ?? searchPlaceholder}
          className="w-full lg:w-80 xl:w-96 shrink-0"
        />

        <div className="flex flex-1 flex-wrap sm:flex-nowrap gap-2 min-w-0">
          {selects}
        </div>
      </div>

      {/* Row 2: Quick Toggle Filters */}
      {toggles && (
        <div className="flex flex-wrap items-center gap-2">{toggles}</div>
      )}

      {/* Row 3: Preset & Custom Chips */}
      {showChipsRow && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {chipsLabel && (
              <span className="text-xs text-gray-500 mr-1">{chipsLabel}</span>
            )}
            {presetChips.map((chip) => {
              const isActive = selectedChips.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => onToggleChip(chip)}
                  aria-pressed={isActive}
                  className={`min-h-[30px] px-2.5 py-1 rounded-md text-xs border transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                      : "bg-black/25 border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  {chip}
                </button>
              );
            })}

            {customChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => onToggleChip(chip)}
                aria-pressed="true"
                className="min-h-[30px] px-2.5 py-1 rounded-md text-xs border bg-blue-500/20 border-blue-500/40 text-blue-300 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>{chip}</span>
                <FiX className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Filter Status */}
      {hasActiveFilters && (
        <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs">
          <span className="text-gray-400 tabular-nums">
            Найдено: {totalItems}
          </span>
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition cursor-pointer"
          >
            <FiX className="w-3.5 h-3.5" />
            <span>Сбросить фильтры</span>
          </button>
        </div>
      )}
    </div>
  );
};

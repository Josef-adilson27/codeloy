"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import {
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
import { AreaOption } from "@/constants/types";
import { AreaIcon } from "../ui/areas/AreaIcon";

export type { AreaOption };

interface AreaSelectProps {
  label?: string;
  value: string;
  options: AreaOption[];
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export const AreaSelect = ({
  label,
  value,
  options,
  onChange,
  error,
  disabled = false,
}: AreaSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setSearch("");
  }, []);

  useClickOutside(containerRef, isOpen, closeDropdown);

  const selectedOption = useMemo(
    () =>
      options.find(
        (opt) => opt.value.toLowerCase() === (value || "").toLowerCase(),
      ),
    [options, value],
  );

  const filteredOptions = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(query) ||
        opt.value.toLowerCase().includes(query),
    );
  }, [options, search]);

  const handleSelect = (nextValue: string) => {
    onChange(nextValue);
    closeDropdown();
  };

  return (
    <div ref={containerRef} className="flex flex-col w-full gap-2 relative">
      {label && (
        <label className="block text-sm font-medium text-gray-300 pl-1">
          {label}
        </label>
      )}

      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (disabled) return;
          if (isOpen) closeDropdown();
          else setIsOpen(true);
        }}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`w-full px-3 py-2.5 text-left rounded-lg border transition-colors input-primary flex items-center justify-between gap-2 ${
          error
            ? "border-red-500/70"
            : isOpen
              ? "border-blue-500/70"
              : "border-white/[0.08] hover:border-white/[0.16]"
        } ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
      >
        <span
          className={`inline-flex items-center gap-2 text-sm truncate ${
            selectedOption ? "text-white" : "text-gray-400"
          }`}
        >
          {(selectedOption || value) && (
            <AreaIcon
              area={
                selectedOption?.icon
                  ? { name: selectedOption.value, icon: selectedOption.icon }
                  : (selectedOption?.value ?? value)
              }
              size={14}
            />
          )}
          <span className="truncate">
            {selectedOption
              ? selectedOption.label
              : value || "Выберите область разработки"}
          </span>
        </span>
        {isOpen ? (
          <FiChevronUp className="w-4 h-4 text-gray-400 shrink-0" />
        ) : (
          <FiChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
        )}
      </button>

      {isOpen && !disabled && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-1.5 bg-[#151821] border border-gray-700/80 rounded-lg shadow-2xl overflow-hidden"
        >
          <div className="p-2 border-b border-gray-800 flex items-center gap-2 bg-gray-900/60">
            <FiSearch className="w-3.5 h-3.5 text-gray-500 shrink-0 ml-1" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск области..."
              className="w-full !p-1 text-sm !bg-transparent !border-0 text-white placeholder-gray-500 focus:outline-none"
              autoFocus
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Очистить поиск"
                className="p-1 text-gray-500 hover:text-white transition-colors"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="overflow-y-auto max-h-60 p-1.5 space-y-0.5">
            {filteredOptions.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">
                Область не найдена
              </p>
            ) : (
              filteredOptions.map((option) => {
                const isSelected =
                  option.value.toLowerCase() === (value || "").toLowerCase();
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(option.value)}
                    className={`w-full px-2.5 py-1.5 text-sm text-left rounded-md transition-colors flex items-center justify-between gap-2 ${
                      isSelected
                        ? "bg-blue-500/15 text-blue-300 font-medium"
                        : "text-gray-300 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <AreaIcon
                        area={
                          option.icon
                            ? { name: option.value, icon: option.icon }
                            : option.value
                        }
                        size={14}
                      />
                      <span className="truncate">{option.label}</span>
                    </span>
                    {isSelected && (
                      <FiCheck className="w-4 h-4 text-blue-400 shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {error && <p className="text-red-400 text-xs">{error}</p>}
    </div>
  );
};
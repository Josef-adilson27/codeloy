"use client";
import { KeyboardEvent, useCallback, useMemo, useRef, useState } from "react";
import {
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiPlus,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
import { TECH_OPTIONS } from "../constants";
import { TechIcon } from "@/components/ui/techStackLists/TechIcon";

interface TechSelectProps {
  selected: string[];
  onChange: (tech: string[]) => void;
  disabled?: boolean;
  hasError?: boolean;
}

export const TechSelect = ({
  selected,
  onChange,
  disabled = false,
  hasError = false,
}: TechSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setSearch("");
  }, []);

  useClickOutside(containerRef, isOpen, closeDropdown);

  const normalizedSelected = useMemo(
    () => new Set(selected.map((item) => item.toLowerCase())),
    [selected],
  );

  const trimmedSearch = search.trim();

  const filteredTech = useMemo(() => {
    const query = trimmedSearch.toLowerCase();
    return TECH_OPTIONS.filter((tech) => tech.toLowerCase().includes(query));
  }, [trimmedSearch]);

  const canAddCustom =
    trimmedSearch.length > 0 &&
    !TECH_OPTIONS.some(
      (tech) => tech.toLowerCase() === trimmedSearch.toLowerCase(),
    ) &&
    !normalizedSelected.has(trimmedSearch.toLowerCase());

  const toggleTech = (tech: string) => {
    if (normalizedSelected.has(tech.toLowerCase())) {
      onChange(
        selected.filter((item) => item.toLowerCase() !== tech.toLowerCase()),
      );
    } else {
      onChange([...selected, tech]);
    }
  };

  const addCustomTech = () => {
    if (!canAddCustom) return;
    onChange([...selected, trimmedSearch]);
    setSearch("");
  };

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      if (canAddCustom) {
        addCustomTech();
      } else if (filteredTech.length === 1) {
        toggleTech(filteredTech[0]);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (disabled) return;
            if (isOpen) closeDropdown();
            else setIsOpen(true);
          }}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className={`w-full px-3 py-2.5 text-left rounded-lg border transition-colors input-primary flex items-center justify-between gap-2 ${
            hasError
              ? "border-red-500/70"
              : isOpen
                ? "border-blue-500/70"
                : "border-white/[0.08] hover:border-white/[0.16]"
          } ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
        >
          <span
            className={`text-sm truncate ${
              selected.length > 0 ? "text-white" : "text-gray-400"
            }`}
          >
            {selected.length === 0
              ? "Выберите технологии"
              : `Выбрано технологий: ${selected.length}`}
          </span>
          {isOpen ? (
            <FiChevronUp className="w-4 h-4 text-gray-400 shrink-0" />
          ) : (
            <FiChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
          )}
        </button>

        {selected.length > 0 && !disabled && (
          <button
            type="button"
            onClick={() => onChange([])}
            title="Очистить технологии"
            aria-label="Очистить выбранные технологии"
            className="px-2.5 py-2.5 text-xs text-gray-400 hover:text-white bg-gray-800/60 hover:bg-gray-800 border border-gray-700/70 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Сбросить
          </button>
        )}
      </div>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {selected.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs bg-blue-500/15 text-blue-300 rounded-md border border-blue-500/25"
            >
              <TechIcon tech={tech} size={13} />
              <span>{tech}</span>
              {!disabled && (
                <button
                  type="button"
                  onClick={() =>
                    onChange(selected.filter((item) => item !== tech))
                  }
                  aria-label={`Удалить ${tech}`}
                  className="text-blue-300/70 hover:text-white transition-colors"
                >
                  <FiX className="w-3 h-3" />
                </button>
              )}
            </span>
          ))}
        </div>
      )}

      {isOpen && !disabled && (
        <div
          role="listbox"
          aria-multiselectable="true"
          className="absolute z-30 w-full mt-1.5 bg-[#151821] border border-gray-700/80 rounded-lg shadow-2xl overflow-hidden"
        >
          <div className="p-2 border-b border-gray-800 flex items-center gap-2 bg-gray-900/60">
            <FiSearch className="w-3.5 h-3.5 text-gray-500 shrink-0 ml-1" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Поиск или добавление технологии..."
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

          <div className="overflow-y-auto max-h-52 p-1.5 space-y-0.5">
            {canAddCustom && (
              <button
                type="button"
                onClick={addCustomTech}
                className="w-full px-2.5 py-1.5 text-sm text-left rounded-md bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 transition-colors flex items-center gap-2 mb-1"
              >
                <FiPlus className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Добавить «{trimmedSearch}»</span>
              </button>
            )}

            {filteredTech.length === 0 && !canAddCustom ? (
              <p className="text-sm text-gray-500 text-center py-4">
                Технология не найдена
              </p>
            ) : (
              filteredTech.map((tech) => {
                const isSelected = normalizedSelected.has(tech.toLowerCase());
                return (
                  <button
                    key={tech}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => toggleTech(tech)}
                    className={`w-full px-2.5 py-1.5 text-sm text-left rounded-md transition-colors flex items-center justify-between gap-2 ${
                      isSelected
                        ? "bg-blue-500/15 text-blue-300 font-medium"
                        : "text-gray-300 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <TechIcon tech={tech} size={15} />
                      <span className="truncate">{tech}</span>
                    </span>
                    {isSelected && (
                      <FiCheck className="w-4 h-4 text-blue-400 shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>

          <div className="px-3 py-1.5 border-t border-gray-800 bg-gray-900/50 flex items-center justify-between text-[11px] text-gray-500">
            <span>Enter — быстро добавить</span>
            <button
              type="button"
              onClick={closeDropdown}
              className="text-blue-400 hover:text-blue-300 font-medium"
            >
              Готово
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import {
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { UserPosition } from "@/api/project/types";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
import { POSITION_GROUPS, POSITION_LABELS } from "../constants";

interface PositionSelectProps {
  selected: UserPosition | undefined;
  onChange: (position: UserPosition) => void;
  disabled?: boolean;
  hasError?: boolean;
}

export const PositionSelect = ({
  selected,
  onChange,
  disabled = false,
  hasError = false,
}: PositionSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setSearch("");
  }, []);

  useClickOutside(containerRef, isOpen, closeDropdown);

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();
    return POSITION_GROUPS.map((group) => ({
      ...group,
      options: group.options.filter((position) =>
        POSITION_LABELS[position].toLowerCase().includes(query),
      ),
    })).filter((group) => group.options.length > 0);
  }, [search]);

  const handleSelect = (position: UserPosition) => {
    onChange(position);
    closeDropdown();
  };

  return (
    <div ref={containerRef} className="relative">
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
          className={`text-sm truncate ${selected ? "text-white" : "text-gray-400"}`}
        >
          {selected ? POSITION_LABELS[selected] : "Выберите роль"}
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
          className="absolute z-30 w-full mt-1.5 bg-[#151821] border border-gray-700/80 rounded-lg shadow-2xl overflow-hidden"
        >
          <div className="p-2 border-b border-gray-800 flex items-center gap-2 bg-gray-900/60">
            <FiSearch className="w-3.5 h-3.5 text-gray-500 shrink-0 ml-1" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск роли..."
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

          <div className="overflow-y-auto max-h-60 p-1.5 space-y-1">
            {filteredGroups.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">
                Роль не найдена
              </p>
            ) : (
              filteredGroups.map((group) => (
                <div key={group.label} className="pb-1 last:pb-0">
                  <p className="px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-gray-500">
                    {group.label}
                  </p>
                  <div className="space-y-0.5">
                    {group.options.map((position) => {
                      const isSelected = selected === position;
                      return (
                        <button
                          key={position}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => handleSelect(position)}
                          className={`w-full px-2.5 py-1.5 text-sm text-left rounded-md transition-colors flex items-center justify-between gap-2 ${
                            isSelected
                              ? "bg-blue-500/15 text-blue-300 font-medium"
                              : "text-gray-300 hover:bg-white/[0.06] hover:text-white"
                          }`}
                        >
                          <span className="truncate">
                            {POSITION_LABELS[position]}
                          </span>
                          {isSelected && (
                            <FiCheck className="w-4 h-4 text-blue-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

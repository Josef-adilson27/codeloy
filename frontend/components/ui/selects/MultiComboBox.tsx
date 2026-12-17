"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { FiCheck, FiChevronDown, FiPlus, FiSearch, FiX } from "react-icons/fi";
import { Option } from "./PrimaryComboBox";

type OnChangeHandler<T> = (value: Partial<T>) => void;

export interface MultiComboBoxProps<T extends Record<string, unknown>> {
  data: Option[];
  value?: T;
  onChange: OnChangeHandler<T>;
  fieldName: keyof T;
  placeholder?: string;
  disabled?: boolean;
  /** Заголовок над селектом (опционально) */
  label?: string;
  /** Иконка рядом с заголовком (опционально) */
  labelIcon?: ReactNode;
  /** Показывать бейдж с количеством (опционально) */
  showCount?: boolean;
  /** Кастомный класс для контейнера (опционально) */
  className?: string;
  /** Текст ошибки валидации (опционально) */
  error?: string;
  /** Разделитель при хранении значений строкой (по умолчанию " / ") */
  separator?: string;
  /** Явный формат значения (автоопределение по value[fieldName] если не указано) */
  valueMode?: "string" | "array";
  /** Включить поиск по вариантам в списке (по умолчанию true) */
  searchable?: boolean;
  /** Разрешить добавление своего значения, если его нет в списке (по умолчанию true) */
  allowCustom?: boolean;
}

const parseSelectedValues = (raw: unknown): string[] => {
  if (Array.isArray(raw)) {
    const seen = new Set<string>();
    const result: string[] = [];
    for (const item of raw) {
      const normalized = String(item ?? "").trim();
      if (!normalized) continue;
      const lower = normalized.toLowerCase();
      if (seen.has(lower)) continue;
      seen.add(lower);
      result.push(normalized);
    }
    return result;
  }

  if (typeof raw === "string") {
    const seen = new Set<string>();
    const result: string[] = [];
    for (const part of raw.split(/(?:\s+\/\s+|,)/)) {
      const normalized = part.trim();
      if (!normalized) continue;
      const lower = normalized.toLowerCase();
      if (seen.has(lower)) continue;
      seen.add(lower);
      result.push(normalized);
    }
    return result;
  }

  return [];
};

export function MultiComboBox<T extends Record<string, unknown>>({
  data,
  value,
  onChange,
  fieldName,
  placeholder = "Выберите...",
  disabled = false,
  label,
  labelIcon,
  showCount = false,
  className = "",
  error,
  separator = " , ",
  valueMode,
  searchable = true,
  allowCustom = true,
}: MultiComboBoxProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const baseId = useId();
  const labelId = `${baseId}-label`;
  const listboxId = `${baseId}-listbox`;

  const rawFieldValue = value?.[fieldName];
  const isArrayMode =
    valueMode === "array" ||
    (valueMode !== "string" && Array.isArray(rawFieldValue));

  const selectedValues = useMemo(
    () => parseSelectedValues(rawFieldValue),
    [rawFieldValue],
  );

  const selectedLowerSet = useMemo(
    () => new Set(selectedValues.map((item) => item.toLowerCase())),
    [selectedValues],
  );

  const optionByLowerValue = useMemo(() => {
    const map = new Map<string, Option>();
    for (const opt of data) {
      map.set(opt.value.toLowerCase(), opt);
    }
    return map;
  }, [data]);

  const filteredOptions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return data;
    return data.filter(
      (opt) =>
        opt.label.toLowerCase().includes(trimmed) ||
        opt.value.toLowerCase().includes(trimmed),
    );
  }, [data, query]);

  const trimmedQuery = query.trim();
  const canAddCustom =
    allowCustom &&
    Boolean(trimmedQuery) &&
    !data.some(
      (opt) =>
        opt.value.toLowerCase() === trimmedQuery.toLowerCase() ||
        opt.label.toLowerCase() === trimmedQuery.toLowerCase(),
    ) &&
    !selectedLowerSet.has(trimmedQuery.toLowerCase());

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEscape = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setQuery("");
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && searchable) {
      const raf = requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isOpen, searchable]);

  const emitChange = (nextValues: string[]) => {
    const nextFieldValue = isArrayMode
      ? nextValues
      : nextValues.join(separator);
    onChange({ [fieldName]: nextFieldValue } as Partial<T>);
  };

  const handleToggleValue = (rawVal: string) => {
    if (disabled) return;
    const normalized = rawVal.trim();
    if (!normalized) return;
    const lower = normalized.toLowerCase();

    const nextValues = selectedLowerSet.has(lower)
      ? selectedValues.filter((item) => item.toLowerCase() !== lower)
      : [...selectedValues, normalized];

    emitChange(nextValues);
  };

  const handleAddCustom = () => {
    if (!canAddCustom || disabled) return;
    emitChange([...selectedValues, trimmedQuery]);
    setQuery("");
  };

  const handleRemoveValue = (target: string) => {
    if (disabled) return;
    const lower = target.toLowerCase();
    emitChange(selectedValues.filter((item) => item.toLowerCase() !== lower));
  };

  const handleClearAll = () => {
    if (disabled) return;
    emitChange([]);
  };

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen((prev) => (e.key === "ArrowDown" ? true : !prev));
    }
  };

  const handleSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (canAddCustom) {
      handleAddCustom();
      return;
    }
    if (filteredOptions.length === 1) {
      handleToggleValue(filteredOptions[0].value);
    }
  };

  const isDisabledControl = disabled || (data.length === 0 && !allowCustom);

  return (
    <div className={className}>
      {(label || error) && (
        <div className="mb-2 flex items-center justify-between gap-2">
          {label ? (
            <label
              id={labelId}
              htmlFor={baseId}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-300"
            >
              {labelIcon && (
                <span aria-hidden="true" className="text-gray-400 shrink-0">
                  {labelIcon}
                </span>
              )}
              <span className="truncate">{label}</span>
            </label>
          ) : (
            <span />
          )}
          {error && <p className="text-red-400 text-xs truncate">{error}</p>}
        </div>
      )}

      <div className="relative" ref={dropdownRef}>
        <div
          id={baseId}
          role="combobox"
          tabIndex={isDisabledControl ? -1 : 0}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-disabled={isDisabledControl}
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : placeholder}
          aria-controls={isOpen ? listboxId : undefined}
          onClick={() => {
            if (isDisabledControl) return;
            setIsOpen((prev) => {
              if (prev) setQuery("");
              return !prev;
            });
          }}
          onKeyDown={handleTriggerKeyDown}
          className={`
            group w-full min-h-[42px] flex items-center justify-between gap-2.5
            px-3 py-1.5
            backdrop-blur-sm border rounded-xl
            bg-gray-900/60 text-sm font-medium text-gray-200
            hover:bg-gray-800/60 hover:border-gray-600
            focus:outline-none focus:ring-2 focus:ring-sky-500/30
            transition-all duration-200
            ${isDisabledControl ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            ${
              error
                ? "border-red-500/80"
                : isOpen
                  ? "border-sky-500 ring-1 ring-sky-500/20"
                  : "border-gray-700"
            }
          `}
        >
          <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1 py-0.5">
            {selectedValues.length === 0 ? (
              <span className="truncate text-gray-500 px-0.5">
                {placeholder}
              </span>
            ) : (
              selectedValues.map((val) => {
                const matched = optionByLowerValue.get(val.toLowerCase());
                return (
                  <span
                    key={val.toLowerCase()}
                    className="inline-flex items-center gap-1.5 max-w-full rounded-lg bg-sky-500/15 border border-sky-500/30 px-2 py-0.5 text-xs font-medium text-sky-200"
                  >
                    {matched?.icon && (
                      <span className="shrink-0 flex items-center">
                        {matched.icon}
                      </span>
                    )}
                    <span className="truncate">{matched?.label ?? val}</span>
                    {!disabled && (
                      <button
                        type="button"
                        aria-label={`Удалить ${matched?.label ?? val}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveValue(val);
                        }}
                        className="shrink-0 rounded p-0.5 text-sky-300/80 hover:text-white hover:bg-sky-500/25 transition cursor-pointer"
                      >
                        <FiX className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                );
              })
            )}

            {showCount && (
              <span className="shrink-0 rounded-full bg-sky-500/15 px-2 py-0.5 text-xs font-semibold text-sky-300 tabular-nums">
                {selectedValues.length}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {selectedValues.length > 0 && !disabled && (
              <button
                type="button"
                aria-label="Очистить выбранные значения"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClearAll();
                }}
                className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            )}

            <FiChevronDown
              aria-hidden="true"
              className={`
                w-4 h-4 text-gray-400 shrink-0
                transition-transform duration-200
                group-hover:text-gray-300
                ${isOpen ? "rotate-180" : ""}
              `}
            />
          </div>
        </div>

        {isOpen && (
          <div
            id={listboxId}
            role="listbox"
            aria-multiselectable="true"
            aria-labelledby={label ? labelId : undefined}
            className="
              absolute top-full left-0 mt-2 z-50
              w-full min-w-full
              bg-gray-900 border border-gray-700 rounded-xl
              shadow-2xl shadow-black/50
              overflow-hidden
              animate-slide-down
            "
          >
            {searchable && (
              <div className="p-2 border-b border-gray-800 bg-gray-900/95">
                <div className="relative flex items-center">
                  <FiSearch
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 pointer-events-none"
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder={
                      allowCustom
                        ? "Поиск или свой вариант..."
                        : "Поиск..."
                    }
                    className="w-full rounded-lg bg-gray-800/70 border border-gray-700/80 pl-8 pr-7 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-sky-500/70"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Сбросить поиск"
                      onClick={() => setQuery("")}
                      className="absolute right-2 text-gray-500 hover:text-gray-300 cursor-pointer"
                    >
                      <FiX className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="max-h-56 overflow-y-auto custom-scrollbar py-1">
              {filteredOptions.length === 0 && !canAddCustom ? (
                <div className="px-3 py-2 text-xs text-gray-500 text-center">
                  Нет вариантов
                </div>
              ) : (
                <>
                  {filteredOptions.map((option) => {
                    const isSelected = selectedLowerSet.has(
                      option.value.toLowerCase(),
                    );
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleToggleValue(option.value)}
                        className={`
                          w-full flex items-center justify-between gap-2.5
                          px-3.5 py-2.5 text-sm text-left cursor-pointer
                          transition-colors duration-150
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500/40
                          ${
                            isSelected
                              ? "bg-sky-500/10 text-sky-300"
                              : "text-gray-300 hover:bg-gray-800/60 hover:text-white"
                          }
                        `}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {option.icon && (
                            <span className="shrink-0 flex items-center">
                              {option.icon}
                            </span>
                          )}
                          <span className="truncate">{option.label}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                            isSelected
                              ? "bg-sky-500/20 border-sky-400 text-sky-300"
                              : "border-gray-600 text-transparent"
                          }`}
                        >
                          <FiCheck className="w-3 h-3" />
                        </span>
                      </button>
                    );
                  })}

                  {canAddCustom && (
                    <button
                      type="button"
                      onClick={handleAddCustom}
                      className="w-full flex items-center gap-2 px-3.5 py-2.5 text-sm text-left text-sky-300 hover:bg-sky-500/10 transition-colors cursor-pointer border-t border-gray-800/80"
                    >
                      <FiPlus className="w-4 h-4 shrink-0" />
                      <span className="truncate">
                        Добавить «{trimmedQuery}»
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MultiComboBox;

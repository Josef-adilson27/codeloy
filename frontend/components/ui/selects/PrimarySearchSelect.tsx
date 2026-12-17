"use client";

import {
  memo,
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FiCheck, FiChevronDown, FiSearch, FiX } from "react-icons/fi";
import { useClickOutside } from "@/hooks/dom/useClickOutside";

export interface UniversalSelectOption {
  value: string;
  label: string;
  icon?: ReactNode;
  keywords?: string[];
  disabled?: boolean;
}

export type UniversalSelectOptionInput = UniversalSelectOption | string;

interface UniversalSelectBaseProps {
  options: ReadonlyArray<UniversalSelectOptionInput>;
  label?: string;
  labelIcon?: ReactNode;
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  allOptionLabel?: string;
  showCount?: boolean;
  showSelectedCount?: boolean;
  caseInsensitive?: boolean;
  error?: string;
  disabled?: boolean;
  variant?: "default" | "form";
  className?: string;
  triggerClassName?: string;
  dropdownClassName?: string;
  selectedTechsSize?:number
}

interface SingleUniversalSelectProps extends UniversalSelectBaseProps {
  multiple?: false;
  value?: string;
  onChange: (value: string) => void;
}

interface MultiUniversalSelectProps extends UniversalSelectBaseProps {
  multiple: true;
  value?: string[];
  onChange: (value: string[] | undefined) => void;
  emptyAsUndefined?: boolean;
}

export type UniversalSelectProps =
  | SingleUniversalSelectProps
  | MultiUniversalSelectProps;

 const PrimarySearchSelect = memo((props: UniversalSelectProps) => {
  const {
    options,
    label,
    labelIcon,
    placeholder = "Выберите...",
    searchable = false,
    searchPlaceholder = "Поиск...",
    emptyText = "Ничего не найдено",
    allOptionLabel,
    showCount = false,
    showSelectedCount = true,
    caseInsensitive = false,
    error,
    selectedTechsSize=2,
    disabled = false,
    variant = "default",
    className = "",
    triggerClassName = "",
    dropdownClassName = "",
  } = props;

  const isMultiple = props.multiple === true;
  const singleValue = isMultiple ? "" : (props.value ?? "");
  const emptyAsUndefined = isMultiple ? (props.emptyAsUndefined ?? true) : true;
  const multiValues = useMemo(
    () => (props.multiple ? (props.value ?? []) : []),
    [props.multiple, props.value],
  );

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const baseId = useId();
  const labelId = `${baseId}-label`;
  const listboxId = `${baseId}-listbox`;

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setQuery("");
  }, []);

  useClickOutside(dropdownRef, isOpen, closeDropdown);

  const normalizeKey = useCallback(
    (val: string) => (caseInsensitive ? val.trim().toLowerCase() : val),
    [caseInsensitive],
  );

  const normalizedOptions = useMemo<UniversalSelectOption[]>(
    () =>
      options.map((opt) =>
        typeof opt === "string" ? { value: opt, label: opt } : opt,
      ),
    [options],
  );

  const optionByKey = useMemo(() => {
    const map = new Map<string, UniversalSelectOption>();
    for (const opt of normalizedOptions) {
      map.set(normalizeKey(opt.value), opt);
    }
    return map;
  }, [normalizedOptions, normalizeKey]);

  const selectedKeys = useMemo(() => {
    if (isMultiple) {
      return new Set(multiValues.map(normalizeKey));
    }
    return new Set(singleValue ? [normalizeKey(singleValue)] : []);
  }, [isMultiple, multiValues, singleValue, normalizeKey]);

  const selectedSingleOption = useMemo(() => {
    if (isMultiple || !singleValue) return undefined;
    return optionByKey.get(normalizeKey(singleValue));
  }, [isMultiple, singleValue, optionByKey, normalizeKey]);

  const selectedMultiOptions = useMemo(() => {
    if (!isMultiple) return [];
    return multiValues.map((val) => {
      const found = optionByKey.get(normalizeKey(val));
      return found ?? { value: val, label: val };
    });
  }, [isMultiple, multiValues, optionByKey, normalizeKey]);

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalizedOptions;
    return normalizedOptions.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.value.toLowerCase().includes(q) ||
        opt.keywords?.some((kw) => kw.toLowerCase().includes(q)),
    );
  }, [normalizedOptions, query]);

  const handleSelectOption = useCallback(
    (option: UniversalSelectOption) => {
      if (option.disabled || disabled) return;

      if (props.multiple) {
        const targetKey = normalizeKey(option.value);
        const exists = selectedKeys.has(targetKey);
        const next = exists
          ? multiValues.filter((item) => normalizeKey(item) !== targetKey)
          : [...multiValues, option.value];

        if (next.length > 0) {
          props.onChange(next);
        } else {
          props.onChange(emptyAsUndefined ? undefined : []);
        }
        return;
      }

      props.onChange(option.value);
      closeDropdown();
    },
    [
      props,
      disabled,
      normalizeKey,
      selectedKeys,
      multiValues,
      emptyAsUndefined,
      closeDropdown,
    ],
  );

  const handleClearAll = useCallback(() => {
    if (disabled) return;
    if (props.multiple) {
      props.onChange(emptyAsUndefined ? undefined : []);
      return;
    }
    props.onChange("");
    closeDropdown();
  }, [props, disabled, emptyAsUndefined, closeDropdown]);

  const triggerText = useMemo(() => {
    if (isMultiple) {
      if (selectedMultiOptions.length === 0) return placeholder;
      const labels = selectedMultiOptions.map((item) => item.label);
      if (labels.length <= selectedTechsSize) return labels.join(", ");
      return `${labels.slice(0,selectedTechsSize).join(", ")} +${labels.length - 2}`;
    }

    if (selectedSingleOption) return selectedSingleOption.label;
    if (singleValue) return singleValue;
    return placeholder;
  }, [
    isMultiple,
    selectedMultiOptions,
    selectedSingleOption,
    singleValue,
    placeholder,
  ]);

  const triggerIcon = useMemo(() => {
    if (isMultiple) {
      return selectedMultiOptions.length === 1
        ? selectedMultiOptions[0]?.icon
        : undefined;
    }
    return selectedSingleOption?.icon;
  }, [isMultiple, selectedMultiOptions, selectedSingleOption]);

  const hasSelection = isMultiple
    ? multiValues.length > 0
    : Boolean(selectedSingleOption || singleValue);

  const isPlaceholderMuted = !hasSelection && !allOptionLabel;
  const isAllSelected = isMultiple ? multiValues.length === 0 : !singleValue;
  const isFormVariant = variant === "form";

  return (
    <div className={`w-full ${className}`} ref={dropdownRef}>
      {label && (
        <label
          id={labelId}
          htmlFor={baseId}
          className={`mb-2 flex items-center gap-1.5 text-sm font-medium text-gray-300 ${
            isFormVariant ? "pl-1" : ""
          }`}
        >
          {labelIcon && (
            <span aria-hidden="true" className="text-gray-400 shrink-0">
              {labelIcon}
            </span>
          )}
          <span className="truncate">{label}</span>
        </label>
      )}

      <div className="relative">
        <button
          id={baseId}
          type="button"
          disabled={disabled}
          onClick={() => {
            if (disabled) return;
            if (isOpen) closeDropdown();
            else setIsOpen(true);
          }}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : placeholder}
          aria-controls={isOpen ? listboxId : undefined}
          className={`
            group w-full flex items-center justify-between gap-2.5 text-left text-sm
            transition-all duration-200 focus:outline-none
            ${
              isFormVariant
                ? `min-h-[42px] px-3 py-2.5 rounded-lg border input-primary ${
                    error
                      ? "border-red-500/70"
                      : isOpen
                        ? "border-blue-500/70"
                        : "border-white/[0.08] hover:border-white/[0.16]"
                  }`
                : `h-[42px] px-3.5 py-2.5 backdrop-blur-sm border rounded-xl bg-gray-900/60 font-medium text-gray-200 hover:bg-gray-800/60 hover:border-gray-600 focus:ring-2 focus:ring-sky-500/30 ${
                    error
                      ? "border-red-500/70 focus:ring-red-500/25"
                      : isOpen
                        ? "border-sky-500 ring-1 ring-sky-500/20"
                        : "border-gray-700"
                  }`
            }
            ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}
            ${triggerClassName}
          `}
        >
          <span className="flex items-center gap-2 min-w-0">
            {triggerIcon && (
              <span className="shrink-0 flex items-center">{triggerIcon}</span>
            )}
            <span
              className={`truncate ${
                isPlaceholderMuted ? "text-gray-400" : "text-white"
              }`}
            >
              {triggerText}
            </span>
            {!isMultiple && showCount && (
              <span className="shrink-0 rounded-full bg-sky-500/15 px-2 py-0.5 text-xs font-semibold text-sky-300 tabular-nums">
                {normalizedOptions.length}
              </span>
            )}
          </span>

          <span className="flex items-center gap-1.5 shrink-0">
            {isMultiple && showSelectedCount && multiValues.length > 0 && (
              <span className="px-1.5 py-0.5 text-[11px] font-semibold rounded-md bg-blue-500/20 text-blue-300 tabular-nums">
                {multiValues.length}
              </span>
            )}
            <FiChevronDown
              aria-hidden="true"
              className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 group-hover:text-gray-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </span>
        </button>

        {isOpen && !disabled && (
          <div
            id={listboxId}
            role="listbox"
            aria-multiselectable={isMultiple || undefined}
            aria-labelledby={label ? labelId : undefined}
            className={`
              absolute top-full left-0 z-50 overflow-hidden shadow-2xl
              ${
                isFormVariant
                  ? "right-0 mt-1.5 bg-[#151821] border border-gray-700/80 rounded-lg"
                  : "mt-2 min-w-full w-max max-w-[min(320px,calc(100vw-2.5rem))] bg-gray-900 border border-gray-700 rounded-xl shadow-black/50 animate-slide-down"
              }
              ${dropdownClassName}
            `}
          >
            {searchable && (
              <div className="p-2 border-b border-gray-800">
                <div className="relative">
                  <FiSearch
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    autoFocus
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-gray-800/70 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-sky-500"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Очистить поиск"
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <FiX className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <div
              className={`max-h-56 overflow-y-auto custom-scrollbar ${
                isFormVariant ? "p-1.5 space-y-0.5" : "py-1"
              }`}
            >
              {allOptionLabel && !query.trim() && (
                <button
                  type="button"
                  role="option"
                  aria-selected={isAllSelected}
                  onClick={handleClearAll}
                  className={`w-full flex items-center justify-between gap-2 text-sm text-left cursor-pointer transition-colors ${
                    isFormVariant
                      ? "px-2.5 py-1.5 rounded-md"
                      : "px-3.5 py-2"
                  } ${
                    isAllSelected
                      ? "bg-sky-500/10 text-sky-300 font-medium"
                      : "text-gray-300 hover:bg-gray-800/60 hover:text-white"
                  }`}
                >
                  <span className="truncate">{allOptionLabel}</span>
                  {isAllSelected && (
                    <FiCheck
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-sky-400 shrink-0"
                    />
                  )}
                </button>
              )}

              {filteredOptions.length === 0 ? (
                <div className="px-3.5 py-3 text-xs text-gray-500 text-center">
                  {emptyText}
                </div>
              ) : (
                filteredOptions.map((option) => {
                  const isSelected = selectedKeys.has(normalizeKey(option.value));
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      disabled={option.disabled}
                      aria-selected={isSelected}
                      onClick={() => handleSelectOption(option)}
                      className={`w-full flex items-center justify-between gap-3 text-sm text-left transition-colors ${
                        isFormVariant
                          ? "px-2.5 py-1.5 rounded-md"
                          : "px-3.5 py-2"
                      } ${
                        option.disabled
                          ? "opacity-40 cursor-not-allowed text-gray-500"
                          : isSelected
                            ? "bg-sky-500/10 text-sky-300 font-medium cursor-pointer"
                            : "text-gray-300 hover:bg-gray-800/60 hover:text-white cursor-pointer"
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        {option.icon && (
                          <span className="shrink-0 flex items-center">
                            {option.icon}
                          </span>
                        )}
                        <span className="truncate">{option.label}</span>
                      </span>
                      {isSelected && (
                        <FiCheck
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-sky-400 shrink-0"
                        />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {error && <p className="text-red-400 text-xs mt-1.5 pl-1">{error}</p>}
    </div>
  );
});

PrimarySearchSelect.displayName = "UniversalSelect";

export default PrimarySearchSelect;

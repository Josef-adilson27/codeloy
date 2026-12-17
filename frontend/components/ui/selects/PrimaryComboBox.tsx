import { useState, useRef, useEffect, useId, type ReactNode } from "react";
import { FiChevronDown, FiCheck } from "react-icons/fi";

type OnChangeHandler<T> = (value: Partial<T>) => void;

export interface Option {
  value: string;
  label: string;
  icon?: ReactNode;
}

interface ComboBoxProps<T extends Record<string, unknown>> {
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
}

export function PrimaryComboBox<T extends Record<string, unknown>>({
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
}: ComboBoxProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const baseId = useId();
  const labelId = `${baseId}-label`;
  const listboxId = `${baseId}-listbox`;

  const currentValue = String(value?.[fieldName] ?? "");
  const selectedOption = data.find((opt) => opt.value === currentValue);

  // Закрытие при клике вне
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Закрытие по Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange({ [fieldName]: optionValue } as Partial<T>);
    setIsOpen(false);
  };

  return (
    <div className={className}>
      {label && (
        <label
          id={labelId}
          htmlFor={baseId}
          className="mb-2 flex items-center gap-1.5 text-sm font-medium text-gray-300"
        >
          {labelIcon && (
            <span aria-hidden="true" className="text-gray-400 shrink-0">
              {labelIcon}
            </span>
          )}
          <span className="truncate">{label}</span>
        </label>
      )}

      <div className="relative" ref={dropdownRef}>
        <button
          id={baseId}
          type="button"
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          disabled={disabled || data.length === 0}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : placeholder}
          aria-controls={isOpen ? listboxId : undefined}
          className={`
            group w-full h-[42px] flex items-center justify-between gap-3
            px-3.5 py-2.5
            backdrop-blur-sm border rounded-xl
            bg-gray-900/60 text-sm font-medium text-gray-200
            hover:bg-gray-800/60 hover:border-gray-600
            focus:outline-none focus:ring-2 focus:ring-sky-500/30
            transition-all duration-200 cursor-pointer
            disabled:opacity-50 disabled:cursor-not-allowed
            ${isOpen ? "border-sky-500 ring-1 ring-sky-500/20" : "border-gray-700"}
          `}
        >
          <div className="flex items-center gap-2 min-w-0">
            {selectedOption?.icon && (
              <span className="shrink-0 flex items-center">
                {selectedOption.icon}
              </span>
            )}
            <span
              className={`truncate ${!selectedOption ? "text-gray-500" : "text-white"}`}
            >
              {selectedOption?.label ?? placeholder}
            </span>

            {showCount && (
              <span
                className="
                  flex-shrink-0 rounded-full bg-sky-500/15 px-2 py-0.5
                  text-xs font-semibold text-sky-300 tabular-nums
                "
              >
                {data.length}
              </span>
            )}
          </div>

          <FiChevronDown
            aria-hidden="true"
            className={`
              w-4 h-4 text-gray-400 flex-shrink-0
              transition-transform duration-200
              group-hover:text-gray-300
              ${isOpen ? "rotate-180" : ""}
            `}
          />
        </button>

        {isOpen && (
          <div
            id={listboxId}
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            className="
              absolute top-full left-0 mt-2 z-50
              min-w-full w-max max-w-[min(300px,calc(100vw-2.5rem))]
              bg-gray-900 border border-gray-700 rounded-xl
              shadow-2xl shadow-black/50
              overflow-hidden
              animate-slide-down
            "
          >
            <div className="max-h-56 overflow-y-auto custom-scrollbar py-1">
              {data.length === 0 ? (
                <div className="px-3 py-2 text-xs text-gray-500 text-center">
                  Нет вариантов
                </div>
              ) : (
                data.map((option) => {
                  const isSelected = option.value === currentValue;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(option.value)}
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
                      {isSelected && (
                        <FiCheck
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-sky-400 flex-shrink-0"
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
    </div>
  );
}

export default PrimaryComboBox;

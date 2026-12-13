
import {
  forwardRef,
  memo,
  ReactNode,
  SelectHTMLAttributes,
  useMemo,
} from 'react';
import { FiChevronDown, FiAlertCircle, FiCheck } from 'react-icons/fi';

interface Option {
  value: string;
  label: string;
  icon?: ReactNode;
}

interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label: string;
  labelIcon?: ReactNode;
  options: Option[];
  edit?: boolean;
  error?: string;
  showErrorText?: boolean;
  placeholder?: string;
  showCount?: boolean;
  onChange?: (value: string) => void;
}

export const PrimarySelectInput = memo(
  forwardRef<HTMLSelectElement, SelectProps>(
    (
      {
        options,
        className = '',
        edit = false,
        label,
        labelIcon,
        error,
        showErrorText = true,
        placeholder = 'Выберите...',
        showCount = false,
        onChange,
        value,
        ...props
      },
      ref,
    ) => {
      // ============================================
      // НОРМАЛИЗАЦИЯ ОПЦИЙ
      // ============================================
      const normalizedOptions = useMemo<Option[]>(
        () =>
          options.map((opt) =>
            typeof opt === 'string'
              ? { value: opt, label: opt }
              : opt,
          ),
        [options],
      );

      // ============================================
      // ВЫБРАННАЯ ОПЦИЯ
      // ============================================
      const selectedOption = useMemo(
        () =>
          normalizedOptions.find(
            (opt) => opt.value === String(value ?? ''),
          ),
        [normalizedOptions, value],
      );

      const hasSelection = Boolean(selectedOption);

      return (
        <div className={`w-full ${className}`}>
          {/* ============================================
          LABEL + ERROR
          ============================================ */}
          <div className="flex justify-between items-center gap-2 mb-2">
            {label && (
              <label className="flex items-center gap-1.5 text-sm font-medium text-gray-300 pl-1">
                {labelIcon && (
                  <span className="text-gray-400 shrink-0">{labelIcon}</span>
                )}
                <span className="truncate">{label}</span>
              </label>
            )}

            {showErrorText && error && (
              <p className="text-red-400 text-xs flex items-center gap-1">
                <FiAlertCircle className="w-3 h-3 shrink-0" />
                <span className="truncate">{error}</span>
              </p>
            )}
          </div>

          {/* ============================================
          SELECT (нативный, скрыт)
          ============================================ */}
          <div className="relative">
            {/* 👇 Нативный select (невидимый, для accessibility) */}
            <select
              ref={ref}
              value={value}
              disabled={edit}
              onChange={(e) => onChange?.(e.target.value)}
              className="
                absolute inset-0 w-full h-full
                opacity-0 cursor-pointer
                disabled:cursor-not-allowed
              "
              {...props}
            >
              {placeholder && (
                <option value="" disabled>
                  {placeholder}
                </option>
              )}
              {normalizedOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {/* 👇 Кастомный триггер (видимый) */}
            <div
              className={`
                group w-full flex items-center justify-between gap-2.5
                min-h-[42px] px-3 py-2.5
                rounded-lg border input-primary
                text-sm text-left
                transition-all duration-200
                ${error
                  ? 'border-red-500/70'
                  : 'border-white/[0.08] hover:border-white/[0.16]'
                }
                ${edit ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <span className="flex items-center gap-2 min-w-0">
                {selectedOption?.icon && (
                  <span className="shrink-0 flex items-center">
                    {selectedOption.icon}
                  </span>
                )}
                <span
                  className={`truncate ${
                    hasSelection ? 'text-white' : 'text-gray-400'
                  }`}
                >
                  {selectedOption?.label ?? placeholder}
                </span>

                {showCount && (
                  <span className="shrink-0 rounded-full bg-sky-500/15 px-2 py-0.5 text-xs font-semibold text-sky-300 tabular-nums">
                    {normalizedOptions.length}
                  </span>
                )}
              </span>

              <span className="flex items-center gap-1.5 shrink-0">
                {hasSelection && !edit && (
                  <FiCheck
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-sky-400"
                  />
                )}
                <FiChevronDown
                  aria-hidden="true"
                  className="w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 group-hover:text-gray-300"
                />
              </span>
            </div>
          </div>
        </div>
      );
    },
  ),
);

PrimarySelectInput.displayName = 'PrimarySelectInput';
import { forwardRef, InputHTMLAttributes, ReactNode } from 'react';


interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  edit?: boolean;
  showErrorText?: boolean;

  /** 👈 Иконка перед input (например, поиск) */
  startIcon?: ReactNode;
  /** 👈 Иконка после input (например, очистка) */
  endIcon?: ReactNode;
  /** 👈 Иконка перед label */
  labelIcon?: ReactNode;
  /** 👈 Колбэк для endIcon (например, очистка) */
  onEndIconClick?: () => void;
}

export const PrimaryInput = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      error,
      label,
      edit = false,
      showErrorText = true,
      fullWidth = false,
      className = '',
      startIcon,
      endIcon,
      labelIcon,
      onEndIconClick,
      ...props
    },
    ref,
  ) => {
    return (
      <div className={`flex flex-col ${fullWidth ? 'w-full' : ''}`}>
        {/* Label + Error */}
        <div className="flex justify-between items-center gap-2">
      {label && (
        <label
      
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


          {showErrorText && error && (
            <p className="text-red-400 text-xs">{error}</p>
          )}
        </div>

        {/* Input с иконками */}
        <div className="relative">
          {/* 👈 Иконка слева */}
          {startIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none flex items-center">
              {startIcon}
            </span>
          )}

          <input
            ref={ref}
            disabled={edit}
            className={`
              wpx-3.5 py-2.5 text-sm text-white
              bg-gray-800/50 border rounded-xl
              placeholder-gray-500
              focus:outline-none focus:ring-2 focus:ring-blue-500/50
              transition
              ${error ? 'border-red-500' : 'border-gray-700'}
              ${startIcon ? 'pl-10' : ''}
              ${endIcon ? 'pr-10' : ''}
              ${className}
            `}
            {...props}
          />

          {/* 👈 Иконка справа */}
          {endIcon && (
            <button
              type="button"
              onClick={onEndIconClick}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition flex items-center"
              tabIndex={-1}
            >
              {endIcon}
            </button>
          )}
        </div>
      </div>
    );
  },
);

PrimaryInput.displayName = 'PrimaryInput';
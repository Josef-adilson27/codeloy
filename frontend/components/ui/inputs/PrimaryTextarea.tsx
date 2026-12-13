import {
  TextareaHTMLAttributes,
  ReactNode,
  forwardRef,
  useId,
} from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  labelIcon?: ReactNode;
  error?: string;
  hint?: string;
  rows?: number;
  fullWidth?: boolean;
  showCharCount?: boolean;
  maxLength?: number;
  showErrorText?: boolean;
  containerClassName?: string;
}

export const PrimaryTextarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      labelIcon,
      error,
      hint,
      showErrorText = true,
      rows = 4,
      fullWidth = true,
      showCharCount = false,
      maxLength,
      containerClassName = "",
      className = "",
      id,
      value,
      disabled,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const currentLength = typeof value === "string" ? value.length : 0;

    return (
      <div
        className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : ""} ${containerClassName}`}
      >
        {(label || (showCharCount && maxLength)) && (
          <div className="flex items-center justify-between gap-2 pl-0.5">
            {label ? (
              <label
                htmlFor={inputId}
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

            {showCharCount && maxLength && (
              <span className="text-xs text-gray-500 tabular-nums shrink-0">
                {currentLength}/{maxLength}
              </span>
            )}
          </div>
        )}

        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          maxLength={maxLength}
          value={value}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          className={`
            w-full px-3.5 py-2.5 rounded-xl
            bg-[var(--input-primary-bg)] border text-sm text-white
            placeholder:text-gray-500
            focus:outline-none focus:ring-2 transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            ${
              error
                ? "border-red-500/70 focus:border-red-500 focus:ring-red-500/20"
                : "border-gray-700/80 hover:border-gray-600 focus:border-sky-500 focus:ring-sky-500/25"
            }
            ${className}
          `}
          {...props}
        />

        {showErrorText && error ? (
          <p role="alert" className="text-red-400 text-xs pl-0.5">
            {error}
          </p>
        ) : hint ? (
          <p className="text-xs text-gray-500 pl-0.5">{hint}</p>
        ) : null}
      </div>
    );
  },
);

PrimaryTextarea.displayName = "PrimaryTextarea";

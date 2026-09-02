import { TextareaHTMLAttributes, ReactNode } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  rows?: number;
  fullWidth?: boolean;
  showCharCount?: boolean;
  maxLength?: number;
}

export const PrimaryTextarea = ({
  label,
  error,
  icon,
  rows = 4,
  fullWidth = true,
  showCharCount = false,
  maxLength,
  className = "",
  id,
  value,
  ...props
}: TextareaProps) => {
  const inputId = id || label?.toLowerCase().replace(/\s/g, "-");

  return (
    <div className={` flex flex-col w-full gap-2 justify-between   h-full`}>
      <label className="block text-sm font-medium text-gray-300 pl-1">
        {label}
        <span className="text-red-400">*</span>
      </label>

      {icon && (
        <div className="absolute top-3 left-3 pointer-events-none">
          <span className="text-gray-500">{icon}</span>
        </div>
      )}

      <textarea
        id={inputId}
        rows={rows}
        maxLength={maxLength}
        className={`
            w-full px-4 py-3 rounded-xl bg-gray-800/50 text-white  ${className}
            border ${error ? "border-red-500" : "border-gray-700"}
            focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20
            transition-all placeholder:text-gray-500 resize-none
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        value={value}
        {...props}
      />

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

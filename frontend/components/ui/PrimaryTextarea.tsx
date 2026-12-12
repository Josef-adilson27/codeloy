import { TextareaHTMLAttributes, ReactNode } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  rows?: number;
  fullWidth?: boolean;
  showCharCount?: boolean;
  maxLength?: number;
  showErrorText?: boolean;
}

export const PrimaryTextarea = ({
  label,
  error,
  showErrorText = true,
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
      <div className="flex justify-between">
        {label && (
          <label className="block text-sm font-medium text-gray-300 pl-1">
            {label}
          </label>
        )}
        {showErrorText && error && (
          <p className="text-red-400 text-xs mt-1">{error}</p>
        )}
      </div>
      <textarea
        id={inputId}
        rows={rows}
        maxLength={maxLength}
        className={`
          ${className}
          
          `}
        value={value}
        {...props}
      />
    </div>
  );
};

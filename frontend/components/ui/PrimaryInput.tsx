// components/ui/PrimaryInput.tsx
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  edit?: boolean;
  showErrorText?: boolean;
}

export const PrimaryInput = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      error,
      label,
      edit = false,
      showErrorText = true,
      fullWidth,
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <div
        className={`flex flex-col w-full gap-2 justify-between ${fullWidth ? "w-full" : ""}`}
      >
        {label && (
          <label className="block text-sm font-medium text-gray-300 pl-1">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            disabled={edit}
            className={`
              input-primary
          
         
            `}
            {...props}
          />
        </div>

        {showErrorText && error && (
          <p className="text-red-400 text-xs mt-1">{error}</p>
        )}
      </div>
    );
  },
);

PrimaryInput.displayName = "PrimaryInput";

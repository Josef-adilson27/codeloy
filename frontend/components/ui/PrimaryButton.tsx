// components/ui/PrimaryButton.tsx
import { ReactNode } from "react";

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClick?: () => void;
  icon?: ReactNode;
  children?: ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
  variant?:
    | "primary"
    | "danger"
    | "success"
    | "warn"
    | "transparent"
    | "gray_800"
    | "gray_900";
  className?: string;
}

export const PrimaryButton = ({
  onClick,
  children,
  type = "button",
  disabled = false,
  loading = false,
  fullWidth = false,
  size = "md",
  variant = "primary",
  className = "",
  ...props
}: PrimaryButtonProps) => {
  // Размеры
  const sizes = {
    sm: "px-3 py-1.5 text-xs h-8",
    md: "px-4 py-2 text-sm h-10",
    lg: "px-6 py-2.5 text-base h-12",
  };

  // Варианты цветов
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/20",
    gray_800:
      "bg-gray-800 shadow-lg shadow-gray-900/20 border  border-gray-700",
    gray_900:
      "bg-gray-900  shadow-lg shadow-gray-900/20 border border-gray-800 ",
    danger: "bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/20",
    success:
      "bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20",
    warn: "bg-yellow-600 hover:bg-yellow-500 shadow-yellow-600/20",
    transparent: "transparent",
  };

  return (
    <button
     
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
         ${className}
        flex items-center justify-center gap-2 rounded-lg font-medium
        transition-all duration-200
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : "w-max"}
        disabled:opacity-50 disabled:cursor-not-allowed
        cursor-pointer
       
      `}
       {...props}
    >
      {loading && (
        <svg
          className="animate-spin w-4 h-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}

      {!loading && children && (
        <div className="flex justify-center items-center gap-1">{children}</div>
      )}
    </button>
  );
};

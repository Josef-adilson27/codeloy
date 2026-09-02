import { ReactNode } from "react";

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  disabled?: boolean;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  size?: "sm" | "md" | "lg";
  theme?: "gray" | "blue" | "green" | "red" | "purple" | "orange";
}

export const TabButtons = ({
  active,
  onClick,
  children,
  disabled = false,
  icon,
  iconPosition = "left",
  className = "",
  size = "md",
  theme = "gray",
}: TabButtonProps) => {
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base",
  };

  const themes = {
    gray: {
      active: "bg-gray-800 text-white shadow-lg shadow-gray-900/20 hover:bg-gray-700 hover:shadow-gray-800/20",
      inactive: "bg-transparent text-gray-400 hover:text-white hover:bg-gray-800/50",
    },
    blue: {
      active: "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500 hover:shadow-blue-500/20",
      inactive: "bg-transparent text-blue-400 hover:text-blue-300 hover:bg-blue-600/20",
    },
    green: {
      active: "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 hover:shadow-emerald-500/20",
      inactive: "bg-transparent text-emerald-400 hover:text-emerald-300 hover:bg-emerald-600/20",
    },
    red: {
      active: "bg-red-600 text-white shadow-lg shadow-red-600/20 hover:bg-red-500 hover:shadow-red-500/20",
      inactive: "bg-transparent text-red-400 hover:text-red-300 hover:bg-red-600/20",
    },
    purple: {
      active: "bg-purple-600 text-white shadow-lg shadow-purple-600/20 hover:bg-purple-500 hover:shadow-purple-500/20",
      inactive: "bg-transparent text-purple-400 hover:text-purple-300 hover:bg-purple-600/20",
    },
    orange: {
      active: "bg-orange-600 text-white shadow-lg shadow-orange-600/20 hover:bg-orange-500 hover:shadow-orange-500/20",
      inactive: "bg-transparent text-orange-400 hover:text-orange-300 hover:bg-orange-600/20",
    },
  };

  const currentTheme = themes[theme] || themes.gray;
  const activeStyles = active ? currentTheme.active : currentTheme.inactive;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex-1
        flex items-center justify-center gap-2
        font-medium rounded-lg
        transition-all duration-200
        cursor-pointer
        ${activeStyles}
        ${sizes[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      {icon && iconPosition === "left" && (
        <span className="flex-shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="flex-shrink-0">{icon}</span>
      )}
    </button>
  );
};
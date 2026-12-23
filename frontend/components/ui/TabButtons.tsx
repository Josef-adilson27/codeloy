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
  theme?: "gray" | "blue" | "green" | "red";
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
    active: "bg-gray-800 text-white hover:bg-gray-700",
    inactive: "bg-gray-800/10 text-white hover:text-gray-300 hover:bg-gray-800/20",
  },
  blue: {
    active: "bg-blue-600 text-white hover:bg-blue-500",
    inactive: "bg-blue-600/10 text-white hover:text-blue-300 hover:bg-blue-600/20",
  },
  green: {
    active: "bg-emerald-600 text-white hover:bg-emerald-500",
    inactive: "bg-emerald-600/10 text-white hover:text-emerald-300 hover:bg-emerald-600/20",
  },
  red: {
    active: "bg-red-600 text-white hover:bg-red-500",
    inactive: "bg-red-600/10 text-white hover:text-red-300 hover:bg-red-600/20",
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

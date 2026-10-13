import { ReactNode } from "react";

interface CardActionButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  icon?: ReactNode;
  children: ReactNode;
  variant?: "default" | "danger";
}

export const CardActionButton = ({
  onClick,
  disabled,
  loading,
  loadingText,
  icon,
  children,
  variant = "default",
}: CardActionButtonProps) => {
  const variantClass =
    variant === "danger"
      ? "hover:bg-red-500/10 hover:text-red-400"
      : "hover:bg-emerald-500/10 hover:text-emerald-400";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex-1 flex items-center justify-center gap-2 h-9 text-sm bg-gray-800 text-gray-200 rounded-xl transition-all disabled:opacity-50 ${variantClass}`}
    >
      {loading ? (
        <>
          <span className="animate-spin rounded-full h-4 w-4 border-2 border-gray-400 border-t-transparent" />
          {loadingText}
        </>
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
};
import { ReactNode } from "react";

interface FilterToggleButtonProps {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
  variant?: "blue" | "amber";
}

export const FilterToggleButton = ({
  active,
  onClick,
  icon,
  label,
  variant = "blue",
}: FilterToggleButtonProps) => {
  const activeStyles =
    variant === "amber"
      ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
      : "bg-blue-500/20 border-blue-500/40 text-blue-300";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
        active
          ? activeStyles
          : "bg-black/25 border-white/10 text-gray-300 hover:bg-white/[0.05]"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

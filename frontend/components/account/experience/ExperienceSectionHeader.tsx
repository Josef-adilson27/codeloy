"use client";

import { FiBriefcase, FiPlus } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface ExperienceSectionHeaderProps {
  count: number;
  onAdd: () => void;
}

export const ExperienceSectionHeader = ({
  count,
  onAdd,
}: ExperienceSectionHeaderProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-800">
      <h3 className="text-base font-semibold text-white flex items-center gap-2">
        <FiBriefcase className="w-4 h-4 text-blue-400 shrink-0" />
        <span>Опыт работы</span>
        <span className="text-xs text-gray-500 tabular-nums">({count})</span>
      </h3>

      <PrimaryButton
        type="button"
        variant="primary"
        onClick={onAdd}
        className="!py-1.5 !px-3 text-xs sm:text-sm"
      >
        <FiPlus className="w-3.5 h-3.5" />
        Добавить
      </PrimaryButton>
    </div>
  );
};

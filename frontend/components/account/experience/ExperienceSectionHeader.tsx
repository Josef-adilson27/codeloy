// components/profile/experience/ExperienceSectionHeader.tsx
"use client";

import { FaPlus } from "react-icons/fa6";

interface ExperienceSectionHeaderProps {
  count: number;
  isOwner: boolean;
  onAdd: () => void;
}

export const ExperienceSectionHeader = ({
  count,
  isOwner,
  onAdd,
}: ExperienceSectionHeaderProps) => {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        💼 Опыт работы
        <span className="text-sm text-gray-500">({count})</span>
      </h3>

      {isOwner && (
        <button
          type="button"
          onClick={onAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition"
        >
          <FaPlus className="w-3.5 h-3.5" />
          Добавить
        </button>
      )}
    </div>
  );
};

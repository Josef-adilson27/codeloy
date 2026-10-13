// components/profile/experience/ExperienceEmpty.tsx
'use client';

import { FaBriefcase, FaPlus } from 'react-icons/fa6';

interface ExperienceEmptyProps {
  isOwner: boolean;
  onAdd: () => void;
}

export const ExperienceEmpty = ({ isOwner, onAdd }: ExperienceEmptyProps) => {
  return (
    <div className="text-center py-8 text-gray-500 border border-dashed border-gray-700 rounded-xl">
      <FaBriefcase className="w-10 h-10 mx-auto mb-3 text-gray-600" />
      <p>Опыт работы пока не добавлен</p>
      {isOwner && (
        <button
          type="button"
          onClick={onAdd}
          className="mt-3 text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1.5 mx-auto"
        >
          <FaPlus className="w-3 h-3" />
          Добавить первую компанию
        </button>
      )}
    </div>
  );
};
"use client"

import { useState } from 'react';

interface TechStackListProps {
  techStack?: string[]; // строка технологий через запятую, например "React, Node.js, PostgreSQL"
  maxVisible?: number; // сколько тегов показывать до "+N"
}

const TechStackList = ({ techStack, maxVisible = 20 }: TechStackListProps) => {
  const [showAllHidden, setShowAllHidden] = useState(false);
  // Строка -> массив: разбиваем по запятой, убираем пробелы и пустые значения
  const technologies =
    techStack.map((tech) => tech.trim())
      .filter(Boolean) ?? [];

  if (technologies.length === 0) return null;

  const visibleTech = technologies.slice(0, maxVisible);
  const hiddenTech = technologies.slice(maxVisible);
  const hiddenCount = hiddenTech.length;

  return (
    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mt-3">
      {visibleTech.map((tech, idx) => (
        <span
          key={idx}
          title={tech}
          className="px-2 py-0.5 md:px-2.5 md:py-1 bg-gray-800/60 border border-gray-700/50 rounded-md   text-gray-300 truncate max-w-[80px] sm:max-w-none"
        >
          {tech}
        </span>
      ))}

      {hiddenCount > 0 && (
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowAllHidden((prev) => !prev)}
            onBlur={() => setShowAllHidden(false)}
            aria-expanded={showAllHidden}
            aria-label={`Показать ещё ${hiddenCount} технологий`}
            className="px-2 py-0.5 md:px-2.5 md:py-1 text-[10px] sm:text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
          >
            +{hiddenCount}
          </button>

          {showAllHidden && (
            <div
              role="tooltip"
              className="absolute z-10 top-full mt-1.5 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 flex flex-wrap gap-1.5 w-max max-w-[220px] p-2 bg-gray-800/60 border border-gray-700/50 rounded-md shadow-lg"
            >
              {hiddenTech.map((tech,idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-[10px] sm:text-xs text-gray-300 whitespace-nowrap"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TechStackList;
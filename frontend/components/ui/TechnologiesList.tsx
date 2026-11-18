import React from "react";
import { FiCode, FiHash } from "react-icons/fi";
export const TechnologiesList = ({ techStack }: { techStack: string[] }) => {
  if (!techStack?.length) {
    return (
      <div
        className="
          flex items-center gap-2 rounded-xl
          border border-dashed border-gray-700/70 bg-gray-800/20
          px-4 py-3 text-sm text-gray-500
        "
      >
        <FiCode aria-hidden="true" className="w-4 h-4 flex-shrink-0" />
        <span>Нет технологий</span>
      </div>
    );
  }

  return (
    <ul aria-label="Технологии" className="flex flex-wrap gap-2">
      {techStack.map((tech) => (
        <li key={tech} className="group">
          <span
            title={tech}
            className="
              inline-flex max-w-[200px] items-center gap-1.5
              rounded-lg border border-gray-700/80 bg-gray-800/60
              px-2.5 py-1 text-xs font-medium text-gray-300
              transition-colors duration-150
             
            "
          >
            <FiCode
              aria-hidden="true"
              className="w-3.5 h-3.5 flex-shrink-0 text-blue-400/80"
            />
            <span className="truncate">{tech}</span>
          </span>
        </li>
      ))}
    </ul>
  );
};

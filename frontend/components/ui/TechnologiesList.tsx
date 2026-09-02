import React from "react";
import { FiCode, FiHash } from "react-icons/fi";

export const TechnologiesList = ({ techStack }: { techStack: string[] }) => {

  if (!techStack?.length) {
    return (
      <div className="flex items-center gap-2 text-gray-500 text-sm">
        <FiCode className="w-4 h-4" />
        <span>Нет технологий</span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {techStack.map((tech, index) => (
        <span
          key={index}
          className="group flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-xl
              bg-gray-800/50 text-gray-300 border border-gray-700
              hover:bg-gray-800 hover:border-gray-600 hover:text-white
              transition-all duration-200 hover:shadow-lg"
        >
          <FiCode className="w-3.5 h-3.5 text-blue-400 group-hover:text-blue-300" />
          {tech}
        </span>
      ))}
    </div>
  );
};

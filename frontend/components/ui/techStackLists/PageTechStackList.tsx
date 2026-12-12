"use client";
import { FiCode } from "react-icons/fi";

interface PageTechStackListProps {
  techStack: string[];
  /** Заголовок секции */
  title?: string;
  /** Пустое состояние */
  emptyText?: string;
}

export const PageTechStackList = ({
  techStack,
  title = "Технологии",
  emptyText = "Технологии не указаны",
}: PageTechStackListProps) => {
  if (techStack.length === 0) {
    return (
      <div className="flex items-center gap-2 py-4 text-sm text-gray-500">
        <FiCode className="w-4 h-4" />
        <span>{emptyText}</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Заголовок */}
      {title && (
        <h3 className="text-sm font-medium text-gray-400 tracking-wider">
          {title}
        </h3>
      )}

      {/* Все технологии */}
      <div className="flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <div
            key={tech}
            className=' className=" flex justify-center items-center gap-1 px-3 py-1 text-sm  bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg hover:bg-blue-500/20 transition-colors"'
          >
            <FiCode className="w-4 h-4" />
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

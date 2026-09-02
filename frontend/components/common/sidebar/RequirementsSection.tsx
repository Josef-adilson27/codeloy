"use client"


import { useState } from "react";
import { FiChevronRight } from "react-icons/fi";

type RequirementsSectionProps = {
  requirements: string[];
  responsibilities: string[];
};

export const RequirementsSection = ({ requirements, responsibilities }: RequirementsSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition"
      >
        {isExpanded ? 'Скрыть детали' : 'Показать полные требования и обязанности'}
        <FiChevronRight className={`w-4 h-4 transition ${isExpanded ? 'rotate-90' : ''}`} />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="grid md:grid-cols-2 gap-6 mt-4 pt-4 border-t border-gray-700/30">
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">Требования</h4>
            <ul className="space-y-1.5">
              {requirements.map((req, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">•</span>
                  {req}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">Обязанности</h4>
            <ul className="space-y-1.5">
              {responsibilities.map((resp, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">•</span>
                  {resp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
import { useState } from "react";
import { FiChevronUp, FiChevronDown, FiCheck, FiX } from "react-icons/fi";
import { TECH_OPTIONS } from "../constants";

export const TechSelect = ({
  selected,
  onChange,
  disabled,
}: {
  selected: string[];
  onChange: (tech: string[]) => void;
  disabled?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredTech = TECH_OPTIONS.filter((tech) =>
    tech.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleTech = (tech: string) => {
    if (selected.includes(tech)) {
      onChange(selected.filter((t) => t !== tech));
    } else {
      onChange([...selected, tech]);
    }
  };

  const removeTech = (tech: string) => {
    onChange(selected.filter((t) => t !== tech));
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full px-3 py-2 text-left rounded-lg border transition-all input-primary
          ${disabled ? " cursor-not-allowed" : ""}
        `}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">
            {selected.length === 0
              ? "Выберите технологии"
              : `Выбрано: ${selected.length}`}
          </span>
          {isOpen ? (
            <FiChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <FiChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </button>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {selected.map((tech) => (
            <span
              key={tech}
              className="flex items-center gap-1 px-2 py-0.5 text-xs bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/20"
            >
              {tech}
              {!disabled && (
                <button
                  type="button"
                  onClick={() => removeTech(tech)}
                  className="hover:text-white transition"
                >
                  <FiX className="w-3 h-3" />
                </button>
              )}
            </span>
          ))}
        </div>
      )}

      {isOpen && !disabled && (
        <div className="absolute z-10 w-full mt-1 bg-zinc-900 border border-gray-700 rounded-lg shadow-xl max-h-48 overflow-hidden">
          <div className="p-2 border-b border-gray-700">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск технологий..."
              className="w-full px-2 py-1 text-sm bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto max-h-36 p-1">
            {filteredTech.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-2">
                Технология не найдена
              </p>
            ) : (
              filteredTech.map((tech) => {
                const isSelected = selected.includes(tech);
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleTech(tech)}
                    className={`
                      w-full px-2 py-1.5 text-sm text-left rounded-lg transition
                      flex items-center justify-between
                      ${
                        isSelected
                          ? "bg-blue-500/20 text-blue-400"
                          : "text-gray-300 hover:bg-gray-800"
                      }
                    `}
                  >
                    <span>{tech}</span>
                    {isSelected && <FiCheck className="w-4 h-4" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

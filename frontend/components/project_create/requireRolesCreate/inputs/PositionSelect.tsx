import { useState } from "react";
import { FiChevronUp, FiChevronDown, FiCheck } from "react-icons/fi";

import { UserPosition } from "@/api/project/types";
import { POSITION_GROUPS, POSITION_LABELS } from "../constants";

export const PositionSelect = ({
  selected,
  onChange,
  disabled,
}: {
  selected: UserPosition | undefined;
  onChange: (position: UserPosition) => void;
  disabled?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredGroups = POSITION_GROUPS.map((group) => ({
    ...group,
    options: group.options.filter((position) =>
      POSITION_LABELS[position].toLowerCase().includes(search.toLowerCase()),
    ),
  })).filter((group) => group.options.length > 0);

  const handleSelect = (position: UserPosition) => {
    onChange(position);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full px-3 py-2 text-left rounded-lg border transition-all input-primary
          ${disabled ? " cursor-not-allowed" : " "}
        `}
      >
        <div className="flex items-center justify-between">
          <span
            className={`text-sm ${selected ? "text-white" : "text-gray-400"}`}
          >
            {selected ? POSITION_LABELS[selected] : "Выберите роль"}
          </span>
          {isOpen ? (
            <FiChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <FiChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </button>

      {isOpen && !disabled && (
        <div className="absolute z-10 w-full mt-1 bg-zinc-900 border border-gray-700 rounded-lg shadow-xl max-h-64 overflow-hidden">
          <div className="p-2 border-b border-gray-700">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск роли..."
              className="w-full px-2 py-1 text-sm bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto max-h-52 p-1">
            {filteredGroups.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-2">
                Роль не найдена
              </p>
            ) : (
              filteredGroups.map((group) => (
                <div key={group.label} className="mb-1">
                  <p className="px-2 py-1 text-[10px] text-gray-600">
                    {group.label}
                  </p>
                  {group.options.map((position) => {
                    const isSelected = selected === position;
                    return (
                      <button
                        key={position}
                        type="button"
                        onClick={() => handleSelect(position)}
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
                        <span>{POSITION_LABELS[position]}</span>
                        {isSelected && <FiCheck className="w-4 h-4" />}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

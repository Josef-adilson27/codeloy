import { UserLevel } from "@/api/auth/types";
import { LEVELS, LEVEL_LABELS, LEVEL_SELECT_STYLES } from "../constants";

export const LevelSelect = ({
  selected,
  onChange,
}: {
  selected: UserLevel;
  onChange: (level: UserLevel) => void;
}) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {LEVELS.map((level) => {
        const isActive = selected === level;
        return (
          <button
            key={level}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(level)}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isActive
                ? LEVEL_SELECT_STYLES[level]
                : "input-primary text-gray-400 border border-white/[0.08] hover:border-white/[0.2] hover:text-white"
            }`}
          >
            {LEVEL_LABELS[level]}
          </button>
        );
      })}
    </div>
  );
};
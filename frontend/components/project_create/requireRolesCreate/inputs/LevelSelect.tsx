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
    <div className="flex gap-2">
      {LEVELS.map((level) => (
        <button
          key={level}
          type="button"
          onClick={() => onChange(level)}
          className={`px-4 py-2 text-sm rounded-lg transition flex-1 ${
            selected === level
              ? LEVEL_SELECT_STYLES[level]
              : "input-primary text-gray-400 border-2 border-transparent hover:border-gray-600"
          }`}
        >
          {LEVEL_LABELS[level]}
        </button>
      ))}
    </div>
  );
};
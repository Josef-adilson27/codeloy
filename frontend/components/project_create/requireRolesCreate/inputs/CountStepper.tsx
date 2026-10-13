import { FiX, FiPlus } from "react-icons/fi";

export const CountStepper = ({
  value,
  onChange,
  min = 1,
  max = 20,
}: {
  value: number;
  onChange: (count: number) => void;
  min?: number;
  max?: number;
}) => {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-8 h-8 flex items-center justify-center bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-gray-700 transition text-gray-400 hover:text-white"
      >
        <FiX className="w-4 h-4" />
      </button>
      <span className="text-white font-medium text-lg min-w-[2rem] text-center">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="w-8 h-8 flex items-center justify-center bg-gray-800/50 border border-gray-700 rounded-lg hover:bg-gray-700 transition text-gray-400 hover:text-white"
      >
        <FiPlus className="w-4 h-4" />
      </button>
    </div>
  );
};
import { FiMinus, FiPlus } from "react-icons/fi";

interface CountStepperProps {
  value: number;
  onChange: (count: number) => void;
  min?: number;
  max?: number;
}

export const CountStepper = ({
  value,
  onChange,
  min = 1,
  max = 20,
}: CountStepperProps) => {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <div className="inline-flex items-center gap-2 bg-gray-900/60 border border-white/[0.08] rounded-lg p-1">
      <button
        type="button"
        disabled={!canDecrement}
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Уменьшить количество"
        className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-800/80 hover:bg-gray-700 disabled:opacity-35 disabled:pointer-events-none transition-colors text-gray-300 hover:text-white cursor-pointer"
      >
        <FiMinus className="w-4 h-4" />
      </button>

      <span className="text-white font-semibold text-base min-w-[2.5rem] text-center tabular-nums">
        {value}
      </span>

      <button
        type="button"
        disabled={!canIncrement}
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Увеличить количество"
        className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-800/80 hover:bg-gray-700 disabled:opacity-35 disabled:pointer-events-none transition-colors text-gray-300 hover:text-white cursor-pointer"
      >
        <FiPlus className="w-4 h-4" />
      </button>
    </div>
  );
};
// components/rating/RatingCriteria.tsx

import { FaStar } from "react-icons/fa6";

interface RatingCriteriaProps {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  value: number;
  onChange: (value: number) => void;
}

export const RatingCriteria = ({ label, description, icon, value, onChange }: RatingCriteriaProps) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-gray-800">{icon}</div>
        <div>
          <label className="text-sm font-medium text-white">{label}</label>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
      </div>

      {/* Слайдер */}
      <div className="flex items-center gap-2">
        <input
          title="rating input"
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="w-12 text-center">
          <span className="text-lg font-semibold text-white">{value.toFixed(1)}</span>
          <span className="text-xs text-gray-500">/5</span>
        </div>
      </div>

      {/* Звезды */}
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            title="rating stars"
            key={star}
            onClick={() => onChange(star)}
            className="focus:outline-none"
          >
            <FaStar
              className={`w-4 h-4 transition-colors ${
                value >= star ? "fill-yellow-400 text-yellow-400" : "text-gray-600"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
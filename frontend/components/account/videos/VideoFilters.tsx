import {
  VIDEO_TYPES,
  VIDEO_TYPE_LABELS,
  type VideoFilterValue,
  type VideoType,
} from "./constants";

interface VideoFiltersProps {
  total: number;
  counts: Partial<Record<VideoType, number>>;
  active: VideoFilterValue;
  onChange: (filter: VideoFilterValue) => void;
}

export const VideoFilters = ({
  total,
  counts,
  active,
  onChange,
}: VideoFiltersProps) => {
  const options: { key: VideoFilterValue; label: string; count: number }[] = [
    { key: "ALL", label: "Все", count: total },
    ...VIDEO_TYPES.filter((type) => counts[type]).map((type) => ({
      key: type as VideoFilterValue,
      label: VIDEO_TYPE_LABELS[type],
      count: counts[type]!,
    })),
  ];

  // Один тип видео — фильтровать нечего
  if (options.length <= 2) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {options.map(({ key, label, count }) => (
        <button
          key={key}
          type="button"
          aria-pressed={active === key}
          onClick={() => onChange(key)}
          className={`px-3 py-1.5 rounded-lg text-sm transition flex items-center gap-1.5 border ${
            active === key
              ? "bg-blue-500/20 text-blue-400 border-blue-500/30"
              : "bg-gray-800/50 text-gray-400 border-gray-700 hover:text-white hover:border-gray-600"
          }`}
        >
          {label}
          <span className="text-xs opacity-70 tabular-nums">({count})</span>
        </button>
      ))}
    </div>
  );
};
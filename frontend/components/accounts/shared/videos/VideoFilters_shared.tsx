import { VIDEO_TYPE_LABELS, VIDEO_TYPES, VideoFilterValue, VideoType } from "./constants";

interface VideoFiltersProps {
  total: number;
  counts: Partial<Record<VideoType, number>>;
  active: VideoFilterValue;
  onChange: (filter: VideoFilterValue) => void;
}

export const VideoFilters_shared = ({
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
    <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 no-scrollbar">
      {options.map(({ key, label, count }) => (
        <button
          key={key}
          type="button"
          aria-pressed={active === key}
          onClick={() => onChange(key)}
          className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 border ${
            active === key
              ? "bg-blue-600/20 text-blue-400 border-blue-500/40"
              : "bg-gray-900/60 text-gray-400 border-gray-800 hover:text-white hover:border-gray-700"
          }`}
        >
          <span>{label}</span>
          <span className="text-xs opacity-70 tabular-nums">({count})</span>
        </button>
      ))}
    </div>
  );
};
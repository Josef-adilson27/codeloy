import { FiTag } from 'react-icons/fi';

interface CardTagsListProps {
  tags: string[];
  /** Максимум видимых тегов */
  maxVisible?: number;
  /** Цветовая схема */
  color?: 'blue' | 'purple' | 'green' | 'gray';
}

const COLOR_STYLES = {
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20',
  purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20',
  green: 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20',
  gray: 'bg-gray-800/60 text-gray-300 border-gray-700/50 hover:bg-gray-700/60',
};

export const CardTagsList = ({
  tags,
  maxVisible = 5,
  color = 'blue',
}: CardTagsListProps) => {
  if (tags.length === 0) {
    return (
      <div className="flex items-center gap-1.5 mt-3 text-xs text-gray-500">
        <FiTag className="w-3.5 h-3.5" />
        <span>Теги не указаны</span>
      </div>
    );
  }

  const visibleTags = tags.slice(0, maxVisible);
  const hiddenCount = tags.length - maxVisible;

  return (
    <div className="flex flex-wrap items-center gap-1.5 mt-3">
      {visibleTags.map((tag) => (
        <span
          key={tag}
          className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border rounded-md transition-colors ${COLOR_STYLES[color]}`}
        >
          #{tag}
        </span>
      ))}
      {hiddenCount > 0 && (
        <span
          className="px-2 py-0.5 text-xs font-medium bg-gray-800/80 text-gray-400 border border-gray-700/50 rounded-md cursor-help"
          title={tags.slice(maxVisible).join(', ')}
        >
          +{hiddenCount}
        </span>
      )}
    </div>
  );
};
// components/photo-modal/PhotoLikes.tsx
import { FiHeart } from 'react-icons/fi';

interface PhotoLikesProps {
  isLiked: boolean;
  likesCount: number;
  onLike: () => void;
  isPending: boolean;
}

export function PhotoLikes({
  isLiked,
  likesCount,
  onLike,
  isPending,
}: PhotoLikesProps) {
  return (
    <div className="px-5 md:px-6 py-4 border-b border-white/[0.06]">
      <button
        onClick={onLike}
        disabled={isPending}
        className="group flex items-center gap-2.5 text-sm font-medium text-white/70 hover:text-white transition-colors disabled:opacity-50"
      >
        <FiHeart
          className={`w-5 h-5 transition-all duration-200 group-hover:scale-110 ${
            isLiked ? 'fill-rose-500 text-rose-500' : 'text-white/40'
          }`}
        />
        {likesCount}{' '}
        {likesCount === 1 ? 'отметка «нравится»' : 'отметок «нравится»'}
      </button>
    </div>
  );
}
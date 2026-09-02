import { PhotoResponse } from "@/api/photosApi/dto/photo-response.dto";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";

import Image from "next/image";
import { FiHeart, FiMessageCircle } from "react-icons/fi";

interface PhotoGridProps {
  photo: PhotoResponse;
  onOpen: () => void;
}

export function PhotoGrid({ photo, onOpen }: PhotoGridProps) {
  const { user } = useCurrentProfileUser();
  const isLiked = photo.likes?.some((like) => like.user.id === user?.id) ?? false;

  return (
    <button
      onClick={onOpen}
      className="group  relative aspect-square w-full rounded-lg overflow-hidden bg-gray-900 border border-gray-800/80 hover:border-gray-700 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50"
    >
      <Image
        src={photo.url}
        alt={photo.discription || 'Фото'}
        fill
        loading="lazy"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      
      {/* Градиент снизу */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      
      {/* Лайки и комментарии */}
      <div className="absolute bottom-2 left-2.5 flex items-center gap-3 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <span className="flex items-center gap-1 text-xs font-medium">
          <FiHeart
            className={`w-3.5 h-3.5 ${
              isLiked ? 'fill-red-500 stroke-red-500' : 'stroke-gray-400'
            }`}
          />
          {photo.likes?.length || 0}
        </span>
        <span className="flex items-center gap-1 text-xs font-medium">
          <FiMessageCircle className="w-3.5 h-3.5" />
          {photo.comments?.length || 0}
        </span>
      </div>
    </button>
  );
}
// components/photo-modal/PhotoImage.tsx
import Image from "next/image";
import { useState } from "react";
import { FiTrash } from "react-icons/fi";

interface PhotoImageProps {
  url: string;
  alt: string;
  onHandlePhotoDelete: () => void;
  canDelete?: boolean;
}

export function PhotoImage({
  url,
  alt,
  onHandlePhotoDelete,
  canDelete = true,
}: PhotoImageProps) {
  return (
    <div className="relative w-full md:w-3/5 h-72 md:h-full shrink-0 ">
      {canDelete && (
        <button
          type="button"
          onClick={onHandlePhotoDelete}
          aria-label="Удалить фото"
          className="z-10 absolute m-3 bg-black/50 hover:bg-red-600/80 text-white transition-all p-2 rounded-full"
        >
          <FiTrash />
        </button>
      )}
      <Image
        src={url}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 60vw"
      />
    </div>
  );
}

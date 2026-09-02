// components/photo-modal/PhotoImage.tsx
import Image from "next/image";
import { useState } from "react";
import { FiTrash } from "react-icons/fi";

interface PhotoImageProps {
  url: string;
  alt: string;
  onHandlePhotoDelete: () => void;
}

export function PhotoImage({ url, alt, onHandlePhotoDelete }: PhotoImageProps) {
  return (
    <div className="relative w-full md:w-3/5 h-72 md:h-full shrink-0 ">
      <button
        onClick={onHandlePhotoDelete}
        className="z-10 absolute m-3 hover:bg-red-600/20 transition-all p-2 rounded-full"
      >
        <FiTrash />
      </button>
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

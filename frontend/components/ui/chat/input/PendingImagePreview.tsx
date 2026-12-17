"use client"
import Image from "next/image";
import { FiImage, FiX } from "react-icons/fi";
import { formatFileSize } from "./utils";
import { PendingImage } from "./types";


interface PendingImagePreviewProps {
  image: PendingImage;
  onRemove: () => void;
}

export const PendingImagePreview = ({
  image,
  onRemove,
}: PendingImagePreviewProps) => (
  <div className="flex items-start gap-2 p-2 mx-5 bg-gray-800/50 border border-gray-700 rounded-xl">
    <div className="relative flex-shrink-0">
      <Image
        width={64}
        height={64}
        unoptimized
        src={image.previewUrl}
        alt="Preview"
        className="w-16 h-16 object-cover rounded-lg"
      />
      <button
        type="button"
        onClick={onRemove}
        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition"
        title="Удалить"
      >
        <FiX className="w-3 h-3" />
      </button>
    </div>

    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        <FiImage className="w-3 h-3" />
        <span className="truncate">{image.file.name}</span>
      </div>
      <p className="text-xs text-gray-500 mt-0.5">
        {formatFileSize(image.file.size)}
      </p>
      <p className="text-xs text-gray-500 mt-1">
        Добавьте подпись (необязательно)
      </p>
    </div>
  </div>
);

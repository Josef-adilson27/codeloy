"use client";

import { FiPlus } from "react-icons/fi";
interface UploadBlockProps {
  onSelectFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

export function AccountPhotoUploadBlock({
  onSelectFile,
  disabled = false,
}: UploadBlockProps) {
  return (
    <label className="group relative aspect-square w-full rounded-lg overflow-hidden bg-gray-800/30 border-2 border-dashed border-gray-700/50 hover:border-gray-500 transition-all cursor-pointer flex flex-col items-center justify-center">
      <input
        type="file"
        accept="image/*"
        onChange={onSelectFile}
        disabled={disabled}
        className="hidden"
      />
      <FiPlus className="w-6 h-6 text-gray-500 group-hover:text-gray-300 transition" />
      <span className="text-xs text-gray-500 group-hover:text-gray-300 transition mt-1">
        Добавить фото
      </span>
    </label>
  );
}

import Image from "next/image";
import { useState } from "react";
import { FaClosedCaptioning, FaLeaf } from "react-icons/fa6";
import { MdOutlineClose } from "react-icons/md";

export function AccountUploadCaptionModal({
  previewUrl,
  isUploading,
  onCancel,
  onConfirm,
}: {
  previewUrl: string;
  isUploading: boolean;
  onCancel: () => void;
  onConfirm: (description: string) => void;
}) {
  const [description, setDescription] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
  <div className="w-full max-w-sm relative rounded-2xl border border-gray-800 overflow-hidden bg-gray-900">
    {/* ✅ Кнопка закрытия — нормальные стили */}
    <button
      onClick={onCancel}
      disabled={isUploading}
      className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 text-white transition disabled:opacity-50"
      aria-label="Закрыть"
    >
      <MdOutlineClose className="w-5 h-5" />
    </button>

    {/* Превью */}
    <div className="relative aspect-square w-full bg-gray-950">
      <Image
        src={previewUrl}
        alt="Превью"
        fill
        unoptimized
        priority
        sizes="(max-width: 640px) 100vw, 384px"
        className="object-cover"
      />
    </div>

    {/* Форма */}
    <div className="p-4 space-y-3">
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Добавьте подпись к фото (необязательно)"
        rows={2}
        maxLength={280}
        className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-white/20"
      />
      <div className="flex gap-2">
        <button
          onClick={onCancel}
          disabled={isUploading}
          className="flex-1 py-2 text-sm font-medium text-gray-400 hover:text-white transition disabled:opacity-50"
        >
          Отмена
        </button>
        <button
          onClick={() => onConfirm(description)}
          disabled={isUploading}
          className="flex-1 py-2 text-sm font-medium bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition disabled:opacity-50"
        >
          {isUploading ? 'Публикация...' : 'Опубликовать'}
        </button>
      </div>
    </div>
  </div>
</div>
  );
}
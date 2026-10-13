import Image from "next/image";
import { useState } from "react";

interface MessageEditFormProps {
  initialText: string;
  imageUrl?: string | null;
  onSave: (text: string) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
}

export const MessageEditForm = ({
  initialText,
  imageUrl,
  onSave,
  onCancel,
  isSaving,
}: MessageEditFormProps) => {
  const [text, setText] = useState(initialText);

  const handleSave = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    await onSave(trimmed);
  };

  return (
    <div className="space-y-2">
      {imageUrl && (
        <Image
          unoptimized
          src={imageUrl}
          width={200}
          height={200}
          alt="Attached"
          className="max-w-full max-h-40 rounded-lg object-cover opacity-60"
        />
      )}

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full px-2 py-1.5 bg-gray-900/50 border border-gray-600 rounded-md text-white text-sm resize-none focus:outline-none focus:ring-1 focus:ring-blue-400"
        rows={2}
        autoFocus
        placeholder="Редактировать сообщение..."
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSave();
          }
          if (e.key === "Escape") {
            onCancel();
          }
        }}
      />

      <div className="flex items-center gap-2 text-xs">
        <button
          onClick={handleSave}
          disabled={!text.trim() || isSaving}
          className="px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded transition disabled:opacity-50"
        >
          {isSaving ? "Сохранение..." : "Сохранить"}
        </button>
        <button
          onClick={onCancel}
          className="px-2 py-1 text-gray-300 hover:text-white transition"
        >
          Отмена
        </button>
        <span className="text-gray-500 ml-auto hidden sm:inline">
          Enter — сохранить, Esc — отмена
        </span>
      </div>
    </div>
  );
};
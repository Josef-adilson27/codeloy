"use client";
import Image from "next/image";
import { useState } from "react";
import { FiCheck } from "react-icons/fi";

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

  const trimmedImageUrl = imageUrl?.trim();

  return (
    <div className="space-y-2">
      {trimmedImageUrl && (
        <Image
          unoptimized
          src={trimmedImageUrl}
          width={200}
          height={200}
          alt="Attached"
          loading="lazy"
          decoding="async"
          className="max-w-full max-h-40 rounded object-cover opacity-60"
        />
      )}

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="
          w-full px-2.5 py-2 resize-none rounded
          bg-black/30 border border-white/20
          text-sm text-white placeholder-white/40
          focus:outline-none focus:border-blue-200/60 focus:ring-1 focus:ring-blue-200/60
        "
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

      <div className="flex items-center gap-1.5 text-xs">
        <button
          onClick={handleSave}
          disabled={!text.trim() || isSaving}
          className="
            flex items-center gap-1 px-2.5 py-1 rounded
            bg-white font-medium text-blue-700
            hover:bg-blue-50 transition
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          {!isSaving && <FiCheck className="h-3 w-3" />}
          {isSaving ? "Сохранение..." : "Сохранить"}
        </button>
        <button
          onClick={onCancel}
          className="px-2 py-1 rounded text-blue-100/80 hover:bg-white/10 hover:text-white transition"
        >
          Отмена
        </button>
        <span className="text-blue-100/50 ml-auto hidden sm:inline">
          Enter — сохранить, Esc — отмена
        </span>
      </div>
    </div>
  );
};

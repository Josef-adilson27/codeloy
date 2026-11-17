"use client";

import { useEffect, useRef } from "react";

const DEFAULT_REACTIONS = ["👍", "❤️", "😂", "😮", "🔥", "🙏"];

interface ReactionPickerProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
  /** Реакции, которые пользователь уже ставил на это сообщение — показываются первыми */
  existingReactions?: { emoji: string }[];
}

export const ReactionPicker = ({
  onSelect,
  onClose,
  existingReactions = [],
}: ReactionPickerProps) => {
  const ref = useRef<HTMLDivElement>(null);

  // Закрытие по клику вне
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("click", handleClickOutside); // ← click
    return () => document.removeEventListener("click", handleClickOutside);
  }, [onClose]);

  // Собираем список: сначала уже поставленные, потом базовые (без дублей)
  const usedEmojis = existingReactions.map((r) => r.emoji);
  const emojis = [
    ...usedEmojis,
    ...DEFAULT_REACTIONS.filter((e) => !usedEmojis.includes(e)),
  ];

  return (
    <div
      ref={ref}
      className="
        absolute z-[999] bottom-full left-0 mb-2
        flex items-center gap-0.5 p-1
        bg-gray-900 border border-gray-700/70 rounded-md
        shadow-xl shadow-black/40
        animate-in fade-in zoom-in-95 duration-100
      "
    >
      {emojis.map((emoji) => (
        <button
          key={emoji}
          type="button"
          onClick={() => {
            onSelect(emoji);
            onClose();
          }}
          className={`
            flex h-8 w-8 items-center justify-center text-lg rounded
            hover:bg-blue-950/60 hover:scale-110 active:scale-95
            transition-transform duration-100
            ${usedEmojis.includes(emoji) ? "bg-blue-500/15" : ""}
          `}
          aria-label={`Реакция ${emoji}`}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
};
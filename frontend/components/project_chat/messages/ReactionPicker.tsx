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
  document.addEventListener("click", handleClickOutside);   // ← click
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
      className=" absolute  z-999
             flex items-center gap-0.5 px-2 py-1.5
        bg-gray-900/95 border border-gray-700/60 rounded-full
        shadow-xl shadow-black/40 backdrop-blur-md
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
          className="
            w-8 h-8 flex items-center justify-center text-lg rounded-full
            hover:bg-blue-950/60 hover:scale-125
            transition-transform duration-100
          "
          aria-label={`Реакция ${emoji}`}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
};




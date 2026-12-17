"use client";
import { ChatReaction } from "@/api/project-chat/types";
import { forwardRef, useEffect, useRef, useState } from "react";
import { FiPlus, FiSmile } from "react-icons/fi";


interface ReactionBarProps {
  reactions: ChatReaction[];
  onToggle: (emoji: string) => void;
  onAddReaction?: () => void;
  className?: string;
}

const QUICK_REACTIONS = ["👍", "❤️", "🔥", "😂", "😮", "😢", "🎉", "👏"];

export const ReactionBar = ({
  reactions,
  onToggle,
  className = "",
}: ReactionBarProps) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsPickerOpen(false);
      }
    };

    if (isPickerOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isPickerOpen]);

  const handlePickerSelect = (emoji: string) => {
    onToggle(emoji);
    setIsPickerOpen(false);
  };

  if (reactions.length === 0) {
    return (
      <div className={`relative flex items-center gap-1 mt-1 ${className}`}>
        <button
          type="button"
          onClick={() => setIsPickerOpen(!isPickerOpen)}
          className="
            opacity-0 group-hover:opacity-100 focus-visible:opacity-100
            flex h-6 items-center gap-1 px-1.5
            rounded text-xs text-gray-500
            hover:bg-black/20 hover:text-gray-300
            transition-all duration-200
          "
          title="Добавить реакцию"
        >
          <FiSmile className="w-3.5 h-3.5" />
        </button>

        {isPickerOpen && (
          <BarReactionPicker
            ref={pickerRef}
            onSelect={handlePickerSelect}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-1 mt-1.5 ${className}`}>
      {reactions.map((reaction) => (
        <button
          key={reaction.emoji}
          type="button"
          onClick={() => onToggle(reaction.emoji)}
          className={`
            flex h-6 items-center gap-1 px-1.5
            rounded text-xs font-medium
            border transition-all duration-150 active:scale-95
            ${
              reaction.reactedByMe
                ? "bg-blue-400/25 border-blue-300/60 text-blue-50 hover:bg-blue-400/35"
                : "bg-black/20 border-white/15 text-gray-200 hover:bg-black/30 hover:border-white/25"
            }
          `}
          title={reaction.reactedByMe ? "Убрать реакцию" : "Поставить реакцию"}
        >
          <span className="text-sm leading-none">{reaction.emoji}</span>
          <span className="leading-none tabular-nums">{reaction.count}</span>
        </button>
      ))}

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsPickerOpen(!isPickerOpen)}
          className="
            flex h-6 w-6 items-center justify-center
            rounded border border-white/15 bg-black/20
            text-gray-300 hover:text-white
            hover:bg-black/30
            transition-all duration-150 active:scale-95
          "
          title="Добавить реакцию"
        >
          <FiPlus className="w-3 h-3" />
        </button>

        {isPickerOpen && (
          <BarReactionPicker
            ref={pickerRef}
            onSelect={handlePickerSelect}
          />
        )}
      </div>
    </div>
  );
};

const BarReactionPicker = forwardRef<
  HTMLDivElement,
  { onSelect: (emoji: string) => void }
>(({ onSelect }, ref) => {
  return (
    <div
      ref={ref}
      className="
        absolute z-50 bottom-full left-0 mb-2
        p-1.5 bg-gray-900 border border-gray-700/70
        rounded-md shadow-xl shadow-black/40
        animate-fade-in
      "
    >
      <div className="grid grid-cols-4 gap-0.5">
        {QUICK_REACTIONS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => onSelect(emoji)}
            className="
              flex h-9 w-9 items-center justify-center
              text-lg rounded
              hover:bg-gray-800 hover:scale-110 active:scale-95
              transition-all duration-150
            "
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
});

BarReactionPicker.displayName = "BarReactionPicker";

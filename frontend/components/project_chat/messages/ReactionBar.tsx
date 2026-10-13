// components/chat/ReactionBar.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { FiSmile, FiPlus } from 'react-icons/fi';

// ============================================
// ТИПЫ
// ============================================
interface Reaction {
  emoji: string;
  count: number;
  reactedByMe: boolean;
}

interface ReactionBarProps {
  reactions: Reaction[];
  onToggle: (emoji: string) => void;
  onAddReaction?: () => void; // 👈 Опционально: своя кнопка "+"
  className?: string;
}

// ============================================
// БЫСТРЫЕ РЕАКЦИИ (для пикера)
// ============================================
const QUICK_REACTIONS = ['👍', '❤️', '🔥', '😂', '😮', '😢', '🎉', '👏'];

export const ReactionBar = ({
  reactions,
  onToggle,
  className = '',
}: ReactionBarProps) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  // ============================================
  // ЗАКРЫТИЕ ПИКЕРА ПРИ КЛИКЕ ВНЕ
  // ============================================
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsPickerOpen(false);
      }
    };

    if (isPickerOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isPickerOpen]);
  console.log(reactions);
  // ============================================
  // КЛИК ПО РЕАКЦИИ
  // ============================================
  const handleReactionClick = (emoji: string) => {
    onToggle(emoji);
  };

  // ============================================
  // ВЫБОР ИЗ ПИКЕРА
  // ============================================
  const handlePickerSelect = (emoji: string) => {
    onToggle(emoji);
    setIsPickerOpen(false);
  };

  // ============================================
  // ЕСЛИ РЕАКЦИЙ НЕТ — показываем только кнопку "+"
  // ============================================
  if (reactions.length === 0) {
    return (
      <div className={`flex items-center gap-1 mt-1 ${className}`}>
        <button
          type="button"
          onClick={() => setIsPickerOpen(!isPickerOpen)}
          className="
            opacity-0 group-hover:opacity-100
            flex items-center gap-1 px-2 py-1
            rounded-full text-xs text-gray-500
            hover:bg-gray-700/50 hover:text-gray-300
            transition-all duration-200
          "
          title="Добавить реакцию"
        >
          <FiSmile className="w-3.5 h-3.5" />
        </button>

        {/* Пикер */}
        {isPickerOpen && (
          <ReactionPicker
            ref={pickerRef}
            onSelect={handlePickerSelect}
            onClose={() => setIsPickerOpen(false)}
          />
        )}
      </div>
    );
  }

  // ============================================
  // ЕСТЬ РЕАКЦИИ — показываем их + кнопку "+"
  // ============================================
  return (
    <div className={`flex flex-wrap items-center gap-1 mt-1.5 ${className}`}>
      {/* Существующие реакции */}
      {reactions.map((reaction) => (
        <button
          key={reaction.emoji}
          type="button"
          onClick={() => handleReactionClick(reaction.emoji)}
          className={`
            flex items-center gap-1 px-2 py-0.5
            rounded-full text-xs font-medium
            border transition-all duration-200
            ${
              reaction.reactedByMe
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-300 hover:bg-blue-500/30'
                : 'bg-gray-700/30 border-gray-600/50 text-gray-300 hover:bg-gray-700/50'
            }
          `}
          title={reaction.reactedByMe ? 'Убрать реакцию' : 'Поставить реакцию'}
        >
          <span className="text-sm leading-none">{reaction.emoji}</span>
          <span className="leading-none">{reaction.count}</span>
        </button>
      ))}

      {/* Кнопка "Добавить реакцию" */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsPickerOpen(!isPickerOpen)}
          className="
            flex items-center justify-center
            w-6 h-6 rounded-full
            bg-gray-700/30 border border-gray-600/50
            text-gray-400 hover:text-white
            hover:bg-gray-700/50
            transition-all duration-200
          "
          title="Добавить реакцию"
        >
          <FiPlus className="w-3 h-3" />
        </button>

        {/* Пикер */}
        {isPickerOpen && (
          <ReactionPicker
            ref={pickerRef}
            onSelect={handlePickerSelect}
            onClose={() => setIsPickerOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

// ============================================
// ПИКЕР РЕАКЦИЙ (выпадающий список)
// ============================================
import { forwardRef } from 'react';

interface ReactionPickerProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

const ReactionPicker = forwardRef<HTMLDivElement, ReactionPickerProps>(
  ({ onSelect, onClose }, ref) => {
    return (
      <div
        ref={ref}
        className="
          absolute z-50 bottom-full left-0 mb-2
          p-2 bg-gray-800 border border-gray-700
          rounded-xl shadow-2xl
          animate-fade-in
        "
      >
        <div className="grid grid-cols-4 gap-1">
          {QUICK_REACTIONS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => onSelect(emoji)}
              className="
                w-8 h-8 flex items-center justify-center
                text-lg rounded-lg
                hover:bg-gray-700 hover:scale-110
                transition-all duration-150
              "
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>
    );
  },
);

ReactionPicker.displayName = 'ReactionPicker';
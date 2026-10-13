"use client";

import { useEffect, useRef, useState } from "react";
import {
  FiCornerUpLeft,
  FiEdit2,
  FiMoreVertical,
  FiTrash2,
} from "react-icons/fi";

interface MessageActionsMenuProps {
  onEdit: () => void;
  onDelete: () => void;
  onReply: () => void;
  align?: "left" | "right";
}

export const OwnMessageActionsMenu = ({
  onEdit,
  onDelete,
  onReply,
  align = "right",
}: MessageActionsMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Закрытие по клику вне меню
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      {/* Кнопка «три точки» */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className={`
          p-1.5 rounded-full transition
          bg-gray-900/90 border border-gray-700/60 backdrop-blur-sm
          text-gray-400 hover:text-blue-300 hover:border-blue-600/50
          ${isOpen ? "text-blue-300 border-blue-600/50" : ""}
        `}
        title="Действия"
        aria-label="Действия с сообщением"
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <FiMoreVertical className="w-4 h-4" />
      </button>

      {/* Выпадающее меню */}
      {isOpen && (
        <div
          role="menu"
          className={`
            absolute z-30 mt-1 min-w-[160px] py-1
            bg-gray-900/95 border border-gray-700/60 rounded-lg
            shadow-xl shadow-black/40 backdrop-blur-md
            ${align === "right" ? "right-0" : "left-0"}
          `}
        >
          <button
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onEdit();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-300 hover:bg-blue-950/60 hover:text-blue-200 transition"
          >
            <FiEdit2 className="w-3.5 h-3.5" />
            Редактировать
          </button>

          <button
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onDelete();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-300 hover:bg-red-950/60 hover:text-red-300 transition"
          >
            <FiTrash2 className="w-3.5 h-3.5" />
            Удалить
          </button>

          <button
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onReply();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            <FiCornerUpLeft className="w-3.5 h-3.5" />
            Ответить
          </button>
        </div>
      )}
    </div>
  );
};

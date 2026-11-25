"use client";

import ForCertainRole from "@/components/common/ForCertainRole";
import { useEffect, useRef, useState } from "react";
import {
  FiCornerUpLeft,
  FiEdit2,
  FiMoreVertical,
  FiTrash2,
} from "react-icons/fi";
import { MdOutlinePushPin, MdPushPin } from "react-icons/md";

interface MessageActionsMenuProps {
  onEdit: () => void;
  onDelete: () => void;
  onReply: () => void;
  align?: "left" | "right";
  isPinned?: boolean;
  onTogglePin?: () => void;
  showPin?: boolean;
}

const ITEM_CLASS =
  "w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-300 transition hover:bg-gray-800 hover:text-white";

export const OwnMessageActionsMenu = ({
  onEdit,
  onDelete,
  onReply,
  align = "right",
  isPinned = false,
  onTogglePin,
  showPin = true,
}: MessageActionsMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className={`
          p-1.5 rounded transition
          bg-gray-900 border border-gray-700/70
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

      {isOpen && (
        <div
          role="menu"
          className={`
            absolute z-30 mt-1 min-w-[180px] py-1 overflow-hidden
            bg-gray-900 border border-gray-700/70 rounded-md
            shadow-xl shadow-black/50
            animate-in fade-in zoom-in-95 duration-100
            ${align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left"}
          `}
        >
          <button
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onReply();
            }}
            className={ITEM_CLASS}
          >
            <FiCornerUpLeft className="w-3.5 h-3.5" />
            Ответить
          </button>

          <button
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onEdit();
            }}
            className={`${ITEM_CLASS} hover:bg-blue-950/60 hover:text-blue-200`}
          >
            <FiEdit2 className="w-3.5 h-3.5" />
            Редактировать
          </button>

          {showPin && onTogglePin && (
            <button
              role="menuitem"
              onClick={() => {
                onTogglePin();
              }}
              className={ITEM_CLASS}
            >
              <ForCertainRole role="TEAMLEAD">
                {isPinned ? (
                  <MdOutlinePushPin className="w-3.5 h-3.5" />
                ) : (
                  <MdPushPin className="w-3.5 h-3.5" />
                )}
              </ForCertainRole>
              {isPinned ? "Открепить" : "Закрепить"}
            </button>
          )}

          <div className="my-1 border-t border-gray-800" role="separator" />

          <button
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              onDelete();
            }}
            className={`${ITEM_CLASS} hover:bg-red-950/60 hover:text-red-300`}
          >
            <FiTrash2 className="w-3.5 h-3.5" />
            Удалить
          </button>
        </div>
      )}
    </div>
  );
};

"use client";

import { MdClose, MdPushPin } from "react-icons/md";

export interface PinnedBarMessage {
  id: string;
  text?: string | null;
  type: "IMAGE" | "TEXT" | "FILE";
  fileName?: string | null;
  author: {
    name: string;
  };
}

interface PinnedBarProps {
  message: PinnedBarMessage | null | undefined;
  isUnpinning: boolean;
  onJump: (messageId: string) => void;
  onUnpin: (messageId: string) => void;
}

const getPreview = (m: PinnedBarMessage) => {
  const text = m.text?.trim();
  if (text) return text;
  if (m.type === "IMAGE") return "📷 Изображение";
  if (m.type === "FILE") return `📎 ${m.fileName ?? "Файл"}`;
  return "Сообщение";
};

export const PinnedBar = ({
  message,
  isUnpinning,
  onJump,
  onUnpin,
}: PinnedBarProps) => {
  if (!message) return null;

  return (
    <div className="flex items-stretch border-b border-gray-800/60 bg-gray-900/80 backdrop-blur-sm">
      <button
        type="button"
        onClick={() => onJump(message.id)}
        aria-label="Перейти к закреплённому сообщению"
        className="group flex min-w-0 flex-1 items-center gap-3 px-4 py-2 text-left transition hover:bg-gray-800/40"
      >
        <span aria-hidden className="h-8 w-0.5 shrink-0 rounded-full bg-blue-500" />
        <MdPushPin className="h-4 w-4 shrink-0 text-blue-400" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-medium text-blue-300">
            Закреплённое сообщение · {message.author.name}
          </span>
          <span className="block truncate text-xs text-gray-400 transition group-hover:text-gray-300">
            {getPreview(message)}
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => onUnpin(message.id)}
        disabled={isUnpinning}
        aria-label="Открепить сообщение"
        title="Открепить"
        className="flex w-11 shrink-0 items-center justify-center text-gray-500 transition hover:bg-gray-800/40 hover:text-white disabled:opacity-50"
      >
        {isUnpinning ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-400 border-t-transparent" />
        ) : (
          <MdClose className="h-4 w-4" />
        )}
      </button>
    </div>
  );
};

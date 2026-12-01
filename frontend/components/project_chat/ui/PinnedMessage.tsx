
'use client';

import { usePinnedMessage, useUnpinMessage } from "@/api/project-chat/project_chat.hooks";
import { FiChevronRight, FiMapPin, FiX } from "react-icons/fi";


interface PinnedMessageProps {
  projectId: string;
  onJumpToMessage?: (messageId: string) => void;
}

export const PinnedMessage = ({ projectId, onJumpToMessage }: PinnedMessageProps) => {
  const { data: pinned } = usePinnedMessage(projectId);
  const unpin = useUnpinMessage(projectId);

  if (!pinned) return null;

  return (
    <div className="
      flex items-center gap-2 px-3 py-2
      bg-blue-500/10 border-b border-blue-500/20
      text-sm
    ">
      <FiMapPin className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />

      <div
        className="flex-1 min-w-0 cursor-pointer hover:opacity-80 transition"
        onClick={() => onJumpToMessage?.(pinned.id)}
      >
        <span className="text-blue-400 font-medium text-xs">
          {pinned.author.name}:
        </span>{' '}
        <span className="text-gray-300 text-xs truncate">
          {pinned.text}
        </span>
      </div>

      <button
        onClick={() => onJumpToMessage?.(pinned.id)}
        className="text-blue-400 hover:text-blue-300 transition"
        title="Перейти к сообщению"
      >
        <FiChevronRight className="w-4 h-4" />
      </button>

      <button
        onClick={() => unpin.mutate(pinned.id)}
        disabled={unpin.isPending}
        className="text-gray-500 hover:text-red-400 transition"
        title="Открепить"
      >
        <FiX className="w-4 h-4" />
      </button>
    </div>
  );
};
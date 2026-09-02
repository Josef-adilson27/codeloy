// components/chat/MessageBubble.tsx

import { Message } from "@/components/comminication/types";
import { FiCheck } from "react-icons/fi";

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isOwn = message.isOwn;

  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${
          isOwn
            ? 'bg-blue-600 text-white rounded-br-sm'
            : 'bg-gray-800/50 text-gray-200 rounded-bl-sm'
        }`}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
        <div
          className={`flex items-center gap-1 mt-1 ${isOwn ? 'justify-end' : 'justify-start'}`}
        >
          <span className="text-[10px] opacity-60">{message.timestamp}</span>
          {isOwn && (
            <span className="text-[10px]">
              {message.isRead ? (
                <FiCheck className="w-3 h-3 text-blue-300" />
              ) : (
                <FiCheck className="w-3 h-3" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
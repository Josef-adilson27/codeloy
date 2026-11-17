import { MessageResponseDto } from "@/api/project_chat/types";
import { FiX } from "react-icons/fi";

interface ReplyPreviewProps {
  replyingTo: MessageResponseDto;
  onCancel?: () => void;
}

export const ReplyPreview = ({ replyingTo, onCancel }: ReplyPreviewProps) => (
  <div className="flex items-center justify-between px-3 py-1.5 mx-5 bg-gray-800/60 border-l-2 border-blue-500 rounded-lg">
    <div className="text-xs text-gray-400 truncate">
      Ответ <span className="text-blue-300">{replyingTo.author.name}</span>:{" "}
      {replyingTo.text?.slice(0, 60) ||
        (replyingTo.type === "IMAGE" ? "📷 Изображение" : "📎 Файл")}
    </div>
    <button
      onClick={onCancel}
      className="text-gray-500 hover:text-white ml-2 flex-shrink-0"
      aria-label="Отменить ответ"
    >
      <FiX className="w-3.5 h-3.5" />
    </button>
  </div>
);
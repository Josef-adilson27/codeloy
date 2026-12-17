import { ChatReplyPreview } from "@/api/project-chat/types";
import { FiCornerUpLeft } from "react-icons/fi";

export const ReplyPreviewInBubble = ({
  replyTo,
  onJump,
  isOwn,
}: {
  replyTo: ChatReplyPreview;
  onJump: (id: string) => void;
  isOwn: boolean;
}) => (
  <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      onJump(replyTo.id);
    }}
    title="Перейти к сообщению"
    className={`
      mb-1.5 flex w-full min-w-0 flex-col text-left
      rounded-sm border-l-[3px] px-2.5 py-1 transition
      ${
        isOwn
          ? "border-blue-200/70 bg-black/20 hover:bg-black/30"
          : "border-blue-400/70 bg-black/25 hover:bg-black/35"
      }
    `}
  >
    <span
      className={`flex items-center gap-1 text-[11px] font-semibold ${
        isOwn ? "text-blue-100" : "text-blue-300"
      }`}
    >
      <FiCornerUpLeft className="h-3 w-3 shrink-0" />
      <span className="truncate">{replyTo.authorName}</span>
    </span>
    <span
      className={`line-clamp-2 break-words text-xs ${
        isOwn ? "text-blue-100/70" : "text-gray-400"
      }`}
    >
      {replyTo.text || (replyTo.type === "IMAGE" ? "📷 Изображение" : "📎 Файл")}
    </span>
  </button>
);

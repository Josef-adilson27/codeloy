import { MessageResponseDto } from "@/api/project_chat/types";

export const ReplyPreviewInBubble = ({
  replyTo,
  onJump,
  isOwn,
}: {
  replyTo: NonNullable<MessageResponseDto["replyTo"]>;
  onJump: (id: string) => void;
  isOwn: boolean;
}) => (
  <button
    onClick={(e) => {
      e.stopPropagation();
      onJump(replyTo.id);
    }}
    className={`
      flex flex-col text-left w-full mb-1.5 px-2 py-1 rounded-lg
      border-l-2 transition
      ${isOwn
        ? "bg-black/15 border-blue-200/60 hover:bg-black/25"
        : "bg-black/25 border-blue-400/60 hover:bg-black/35"
      }
    `}
  >
    <span className={`text-[10px] font-medium ${isOwn ? "text-blue-100" : "text-blue-300"}`}>
      {replyTo.authorName}
    </span>
    <span className={`text-[11px] truncate ${isOwn ? "text-blue-100/70" : "text-gray-400"}`}>
      {replyTo.text || "📷 Изображение"}
    </span>
  </button>
);
import { FiMessageSquare } from "react-icons/fi";

import { useProjectChat } from "@/api/project_chat/project_chat.hooks";
import { ProjectWithChatDto } from "@/api/project_chat/types";

interface ProjectChatItemProps {
  project: ProjectWithChatDto;
  isActive: boolean;
  onClick: () => void;
}

export const ProjectChatItem = ({
  project,
  isActive,
  onClick,
}: ProjectChatItemProps) => {
  const { messages } = useProjectChat(project.id);

  const initials = project.name.slice(0, 2).toUpperCase();
  const lastMessage = messages.length > 0 ? messages.at(-1) : null;

  // Не прочитано ли последнее сообщение (если у вас есть поле unreadCount или lastReadAt)
  // const hasUnread = project.unreadCount > 0;

  const formatTime = (date: string | Date) => {
    const d = new Date(date);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    if (isToday) {
      return d.toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" });
  };

  const truncate = (text: string, max = 40) =>
    text.length > max ? text.slice(0, max) + "…" : text;

  return (
    <button
      onClick={onClick}
      className={`
        w-full relative flex items-center gap-3 px-3 py-2.5 rounded-xl
        transition-all duration-200 group text-left
        ${
          isActive
            ? "bg-gradient-to-r from-blue-900/40 to-blue-800/20 border border-blue-700/40 shadow-lg shadow-blue-900/20"
            : "hover:bg-blue-950/30 border border-transparent"
        }
      `}
    >
      {/* Левый индикатор активного чата */}
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-[3px] rounded-r-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.7)]" />
      )}

      {/* Аватар с инициалами */}
      <div className="relative shrink-0">
        <div
          className={`
            w-11 h-11 rounded-full flex items-center justify-center
            text-xs font-semibold transition-all duration-300
            ${
              isActive
                ? "bg-gradient-to-br from-blue-700 to-blue-900 text-blue-100 ring-2 ring-blue-500/60 ring-offset-2 ring-offset-gray-950"
                : "bg-blue-950/60 text-blue-300/80 border border-blue-900/50 group-hover:border-blue-700/60 group-hover:text-blue-200"
            }
          `}
        >
          {initials}
        </div>

        {/* Индикатор непрочитанных */}
        {/* {project.unreadCount > 0 && (
          <span
            className="
              absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1
              rounded-full bg-blue-500 text-[10px] font-bold text-white
              flex items-center justify-center border-2 border-gray-950
              shadow-[0_0_8px_rgba(59,130,246,0.8)]
            "
          >
            {project.unreadCount > 99 ? "99+" : project.unreadCount}
          </span>
        )} */}
      </div>

      {/* Контент: имя + последнее сообщение */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`
              text-sm font-medium truncate transition-colors duration-200
              ${
                isActive
                  ? "text-blue-200"
                  : "text-gray-300 group-hover:text-blue-200"
              }
            `}
          >
            {project.name}
          </span>

          {lastMessage && (
            <span className="text-[10px] text-gray-500 shrink-0 tabular-nums">
              {formatTime(lastMessage.createdAt)}
            </span>
          )}
        </div>

        {lastMessage ? (
          <p
            className={`
              text-xs truncate mt-0.5 transition-colors duration-200
              ${
                isActive
                  ? "text-blue-300/70"
                  : "text-gray-500 group-hover:text-gray-400"
              }
            `}
          >
            {lastMessage.author?.name && (
              <span className="text-blue-400/80">
                {lastMessage.author.name.split(" ")[0]}:
              </span>
            )}{" "}
            {truncate(lastMessage.text || "📎 Вложение", 40)}
          </p>
        ) : (
          <p className="text-xs text-gray-600 italic mt-0.5 flex items-center gap-1.5">
            <FiMessageSquare className="w-3 h-3" />
            Нет сообщений
          </p>
        )}
      </div>
    </button>
  );
};
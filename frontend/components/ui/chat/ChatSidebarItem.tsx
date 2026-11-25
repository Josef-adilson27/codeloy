"use client";
import Image from "next/image";
import { FiMessageSquare } from "react-icons/fi";
import { formatChatItemTime, getRoleBadgeClass, getRoleLabel, truncateText } from "./input/utils";


interface ChatSidebarItemProps {
  title: string;
  avatarUrl?: string | null;
  role?: string;
  isOnline?: boolean;
  isActive: boolean;
  unreadCount?: number;
  lastMessageAuthor?: string | null;
  lastMessageText?: string | null;
  lastMessageTime?: string | Date | null;
  onClick: () => void;
}

export const ChatSidebarItem = ({
  title,
  avatarUrl,
  role,
  isOnline,
  isActive,
  unreadCount = 0,
  lastMessageAuthor,
  lastMessageText,
  lastMessageTime,
  onClick,
}: ChatSidebarItemProps) => {
  const initials = title.slice(0, 2).toUpperCase();
  const roleLabel = getRoleLabel(role);

  return (
    <button
      type="button"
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
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-[3px] rounded-r-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.7)]" />
      )}

      <div className="relative shrink-0">
        {avatarUrl ? (
          <div
            className={`
              w-11 h-11 rounded-full overflow-hidden transition-all duration-300
              ${
                isActive
                  ? "ring-2 ring-blue-500/60 ring-offset-2 ring-offset-gray-950"
                  : "border border-blue-900/50 group-hover:border-blue-700/60"
              }
            `}
          >
            <Image
              src={avatarUrl}
              alt={title}
              width={44}
              height={44}
              unoptimized
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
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
        )}

        {isOnline && (
          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-gray-950" />
        )}

        {unreadCount > 0 && (
          <span
            className="
              absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1
              rounded-full bg-blue-500 text-[10px] font-bold text-white
              flex items-center justify-center border-2 border-gray-950
              shadow-[0_0_8px_rgba(59,130,246,0.8)]
            "
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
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
              {title}
            </span>
            {roleLabel && (
              <span
                className={`text-[9px] px-1.5 py-px rounded-sm font-medium shrink-0 border ${getRoleBadgeClass(
                  role,
                )}`}
              >
                {roleLabel}
              </span>
            )}
          </div>

          {lastMessageTime && (
            <span className="text-[10px] text-gray-500 shrink-0 tabular-nums">
              {formatChatItemTime(lastMessageTime)}
            </span>
          )}
        </div>

        {lastMessageText ? (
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
            {lastMessageAuthor && (
              <span className="text-blue-400/80">
                {lastMessageAuthor.split(" ")[0]}:{" "}
              </span>
            )}
            {truncateText(lastMessageText, 40)}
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

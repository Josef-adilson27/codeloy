"use client";
import Image from "next/image";
import { FiCheck, FiDownload, FiFileText } from "react-icons/fi";
import { MessageEditForm } from "./MessageEditForm";
import { MessageResponseDto } from "@/api/project_chat/types";
import { OwnMessageActionsMenu } from "./OwnMessageActionsMenu";
import { ReactionPicker } from "./ReactionPicker";
import { useState } from "react";
import { ReplyPreviewInBubble } from "./ReplyPreviewInBubble";
import ForCertainRole from "@/components/common/ForCertainRole";
import { ReactionBar } from "./ReactionBar";
import { formatFileSize } from "../utils/utils";
import { toast } from "sonner";

const wasEdited = (msg: MessageResponseDto): boolean => {
  return (
    new Date(msg.updatedAt).getTime() !== new Date(msg.createdAt).getTime()
  );
};

const getRoleLabel = (role?: string): string | null => {
  switch (role) {
    case "TEAMLEAD":
      return "Тимлид";
    case "DEVELOPER":
      return "Разработчик";
    case "MENTOR":
      return "Ментор";
    case "ADMIN":
      return "Админ";
    default:
      return role ?? null;
  }
};

// ============================================
// Общий аватар
// ============================================
const Avatar = ({ message }: { message: MessageResponseDto }) => (
  <Image
    width={32}
    height={32}
    unoptimized
    src={message.author.avatar || "/default-avatar.png"}
    alt={message.author.name}
    className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-2 ring-gray-800"
  />
);

// ============================================
// Общий контент: изображение + текст + время
// ============================================

interface ContentProps {
  message: MessageResponseDto;
  edited: boolean;
  isOwn: boolean;
}

// ============================================
// Компонент
// ============================================
const MessageContent = ({ message, edited, isOwn }: ContentProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const hasImage = !!message.imageUrl;
  const hasFile = !!message.fileUrl;
  const hasText = !!message.text;

  const timeString = new Date(message.createdAt).toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleDownloadClick = async (e: React.MouseEvent) => {
    // Не даём сработать ссылке-обёртке (открытию в новой вкладке),
    // когда пользователь нажал именно на кнопку скачивания
    e.preventDefault();
    e.stopPropagation();

    if (!message.fileUrl || isDownloading) return;

    setIsDownloading(true);
    try {
      const response = await fetch(message.fileUrl);
      if (!response.ok) throw new Error("Не удалось скачать файл");

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = message.fileName || "file";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(blobUrl);
    } catch {
      toast.error("Не удалось скачать файл");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      {/* Изображение */}
      {hasImage && (
        <div className="mb-1.5 -mx-1">
          <Image
            unoptimized
            src={message.imageUrl!}
            width={200}
            height={200}
            alt="Attached"
            className="
              max-w-full max-h-60 rounded-xl object-cover
              cursor-pointer transition hover:opacity-95
              border border-white/10
            "
            onClick={() => window.open(message.imageUrl!, "_blank")}
          />
        </div>
      )}

      {/* Файл: плашка — открывает в новой вкладке, кнопка — скачивает */}
      {hasFile && (
        <a
          href={message.fileUrl!}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            flex items-center gap-2.5 px-3 py-2 mb-1.5 rounded-xl
            border transition cursor-pointer
            ${
              isOwn
                ? "bg-black/15 border-white/10 hover:bg-black/25"
                : "bg-gray-900/50 border-gray-700/50 hover:bg-gray-900/70"
            }
          `}
        >
          <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gray-800/60 flex items-center justify-center">
            <FiFileText className="w-4 h-4 text-gray-300" />
          </div>

          <div className="min-w-0 flex-1">
            <p
              className="text-xs font-medium truncate"
              title={message.fileName || "Файл"}
            >
              {message.fileName || "Файл"}
            </p>
            <p
              className={`text-[10px] ${
                isOwn ? "text-blue-100/60" : "text-gray-500"
              }`}
            >
              {formatFileSize(message.fileSize)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadClick}
            disabled={isDownloading}
            aria-label="Скачать файл"
            title="Скачать"
            className="
              flex-shrink-0 p-1 rounded-md
              hover:bg-white/10 transition
              disabled:opacity-60 disabled:cursor-not-allowed
            "
          >
            {isDownloading ? (
              <span className="block w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <FiDownload className="w-4 h-4 text-gray-400" />
            )}
          </button>
        </a>
      )}

      {/* Текст */}
      {hasText && (
        <p className="break-words whitespace-pre-wrap">{message.text}</p>
      )}

      {/* Мета: свой / чужой */}
      {isOwn ? (
        <div className="flex items-center gap-1.5 mt-1 text-[10px] select-none justify-end text-blue-200/70">
          {edited && <span className="italic">изм.</span>}
          <span className="tabular-nums">{timeString}</span>
          <FiCheck className="w-3 h-3 text-blue-200/80" strokeWidth={3} />
        </div>
      ) : (
        <div className="flex items-center gap-1.5 mt-1 text-[10px] select-none text-gray-500">
          {edited && <span className="italic">изм.</span>}
          <span className="tabular-nums">{timeString}</span>
        </div>
      )}
    </>
  );
};

// ============================================
// Своё сообщение (справа)
// ============================================
const OwnMessageBubble = ({
  message,
  isEditing,
  isUpdating,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  onReply,
  onJumpToMessage,
}: {
  message: MessageResponseDto;
  isOwn: boolean;
  isEditing: boolean;
  isUpdating: boolean;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSaveEdit: (text: string) => Promise<void>;
  onDelete: () => void;
  onReply: () => void;
  onJumpToMessage: (id: string) => void;
}) => {
  const hasImage = !!message.imageUrl;
  const edited = wasEdited(message);

  return (
    <div
      className="flex items-end gap-2 group mt-3 flex-row-reverse"
      id={`msg-${message.id}`}
    >
      <Avatar message={message} />
      <div
        className={`max-w-[75%] relative flex items-center gap-2 flex-row-reverse ${
          isEditing ? "w-full" : ""
        }`}
      >
        <div
          className={`
            relative px-3.5 py-2 text-sm leading-relaxed
            bg-gradient-to-br from-blue-600 to-blue-700
            text-white rounded-2xl rounded-br-md
            shadow-md shadow-blue-950/40
            ${isEditing ? "flex-1" : ""}
          `}
        >
          {isEditing ? (
            <MessageEditForm
              initialText={message.text || ""}
              imageUrl={hasImage ? message.imageUrl : null}
              onSave={onSaveEdit}
              onCancel={onCancelEdit}
              isSaving={isUpdating}
            />
          ) : (
            <>
              {message.replyTo && (
                <ReplyPreviewInBubble
                  replyTo={message.replyTo}
                  onJump={onJumpToMessage}
                  isOwn={true}
                />
              )}
              <MessageContent message={message} edited={edited} isOwn={true} />
              {message.reactions && message.reactions.length > 0 && (
                <ReactionBar
                  reactions={message.reactions}
                  onToggle={() => {}}
                />
              )}
            </>
          )}
        </div>

        {!isEditing && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0">
            <OwnMessageActionsMenu
              onEdit={onStartEdit}
              onDelete={onDelete}
              onReply={onReply}
              align="right"
            />
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// Чужое сообщение (слева)
// ============================================
const OtherMessageBubble = ({
  message,
  onDelete,
  onReply,
  onJumpToMessage,
  onToggleReaction,
}: {
  message: MessageResponseDto;
  onToggleReaction: (messageId: string, emoji: string) => void;
  onReply: () => void;
  onDelete: () => void;
  onJumpToMessage: (id: string) => void;
}) => {
  const edited = wasEdited(message);
  const roleLabel = getRoleLabel(message.author.role);
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleSelectReaction = (emoji: string) => {
    onToggleReaction(message.id, emoji);
  };

  return (
    <div
      className="flex items-end gap-2 group mt-3 flex-row relative"
      id={`msg-${message.id}`}
    >
      <Avatar message={message} />
      <div className="max-w-[75%] relative flex flex-col items-start gap-0.5">
        <div className="relative px-3.5 py-2 text-sm leading-relaxed bg-gray-800/90 text-gray-100 rounded-2xl rounded-bl-md border border-gray-700/50 shadow-sm">
          <div className="flex items-center gap-2 flex-wrap mb-1 justify-start">
            <span className="text-xs font-semibold text-blue-300/90">
              {message.author.name}
            </span>
            {roleLabel && (
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium whitespace-nowrap border`}
              >
                {roleLabel}
              </span>
            )}
          </div>

          {message.replyTo && (
            <ReplyPreviewInBubble
              replyTo={message.replyTo}
              onJump={onJumpToMessage}
              isOwn={false}
            />
          )}

          <MessageContent message={message} edited={edited} isOwn={false} />
          {message.reactions && message.reactions.length > 0 && (
            <ReactionBar
              reactions={message.reactions}
              onToggle={(emoji) => onToggleReaction(message.id, emoji)}
            />
          )}
          <div className="flex items-end gap-3 gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <button
              onClick={() => setPickerOpen((v) => !v)}
              aria-label="Поставить реакцию"
              title="Реакция"
              className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-900 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 transition text-xs"
            >
              🙂
            </button>
            <button
              onClick={onReply}
              className="hover:text-gray-200 text-gray-500 cursor-pointer select-none"
            >
              Ответить
            </button>
            <ForCertainRole role="TEAMLEAD">
              <button
                onClick={onDelete}
                className="hover:text-gray-200 text-gray-500 cursor-pointer select-none"
              >
                Удалить
              </button>
            </ForCertainRole>
          </div>

          {pickerOpen && (
            <ReactionPicker
              onSelect={handleSelectReaction}
              onClose={() => setPickerOpen(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
};
// ============================================
// Публичный экспорт
// ============================================
export const MessageBubble = ({
  message,
  isOwn,
  isEditing,
  isUpdating,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onToggleReaction,
  onDelete,
  onReply,
  onJumpToMessage,
}: {
  message: MessageResponseDto;
  isOwn: boolean;
  isEditing: boolean;
  isUpdating: boolean;
  onToggleReaction: (messageId: string, emoji: string) => void;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSaveEdit: (text: string) => Promise<void>;
  onDelete: () => void;
  onReply: (message: MessageResponseDto) => void;
  onJumpToMessage: (id: string) => void;
}) => {
  return isOwn ? (
    <OwnMessageBubble
      message={message}
      isEditing={isEditing}
      isUpdating={isUpdating}
      onStartEdit={onStartEdit}
      onCancelEdit={onCancelEdit}
      onSaveEdit={onSaveEdit}
      onDelete={onDelete}
      onReply={() => onReply(message)}
      onJumpToMessage={onJumpToMessage}
      isOwn={isOwn}
    />
  ) : (
    <OtherMessageBubble
      message={message}
      onReply={() => onReply(message)}
      onJumpToMessage={onJumpToMessage}
      onDelete={onDelete}
      onToggleReaction={onToggleReaction}
    />
  );
};

"use client";
import Image from "next/image";
import { useState } from "react";
import {
  FiCheck,
  FiCornerUpLeft,
  FiDownload,
  FiFileText,
} from "react-icons/fi";
import { MdPushPin } from "react-icons/md";
import { toast } from "sonner";
import { UserAvatar } from "../../UserAvatar";
import { formatFileSize, getRoleBadgeClass, getRoleLabel } from "../input/utils";
import { MessageEditForm } from "./MessageEditForm";
import { ReplyPreviewInBubble } from "./ReplyPreviewInBubble";
import { OwnMessageActionsMenu } from "./OwnMessageActionsMenu";
import { ReactionBar } from "./ReactionBar";
import { ReactionPicker } from "./ReactionPicker";
import { ChatMessage } from "@/api/project-chat/types";


const wasEdited = (msg: ChatMessage): boolean => {
  return (
    new Date(msg.updatedAt).getTime() !== new Date(msg.createdAt).getTime()
  );
};

const Avatar = ({ message }: { message: ChatMessage }) => (
  <UserAvatar
    size={32}
    src={message.author.avatar}
    name={message.author.name}
    className="w-8 h-8 ring-2 ring-gray-800"
  />
);

interface ContentProps {
  message: ChatMessage;
  edited: boolean;
  isOwn: boolean;
  showReadReceipt?: boolean;
}

const getFileExt = (name?: string | null) => {
  const ext = name?.split(".").pop();
  return ext && ext !== name ? ext.toUpperCase().slice(0, 5) : null;
};

const HOVER_REVEAL =
  "opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100";

const MessageContent = ({
  message,
  edited,
  isOwn,
  showReadReceipt = false,
}: ContentProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const hasImage = !!message.imageUrl;
  const hasFile = !!message.fileUrl;
  const hasText = !!message.text;

  const timeString = new Date(message.createdAt).toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleDownloadClick = async (e: React.MouseEvent) => {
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

  const ext = getFileExt(message.fileName);

  return (
    <>
      {hasImage && (
        <div className="mb-1.5 -mx-1">
          <Image
            unoptimized
            src={message.imageUrl!}
            width={240}
            height={240}
            loading="lazy"
            decoding="async"
            alt="Attached"
            className="
              max-w-full max-h-60 rounded object-cover
              cursor-pointer transition hover:opacity-95
              border border-white/10
            "
            onClick={() => window.open(message.imageUrl!, "_blank")}
          />
        </div>
      )}

      {hasFile && (
        <a
          href={message.fileUrl!}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            flex items-center gap-2.5 px-2.5 py-2 mb-1.5 rounded
            border transition cursor-pointer
            ${
              isOwn
                ? "bg-black/20 border-white/10 hover:bg-black/30"
                : "bg-gray-900/60 border-gray-700/60 hover:bg-gray-900/80"
            }
          `}
        >
          <div
            className={`flex-shrink-0 w-9 h-9 rounded flex items-center justify-center ${
              isOwn ? "bg-white/10" : "bg-gray-800/70"
            }`}
          >
            <FiFileText className="w-4 h-4 text-gray-200" />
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
              {ext && <span>{ext} · </span>}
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
              flex-shrink-0 p-1.5 rounded
              hover:bg-white/10 transition
              disabled:opacity-60 disabled:cursor-not-allowed
            "
          >
            {isDownloading ? (
              <span className="block w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <FiDownload className="w-4 h-4 text-gray-300" />
            )}
          </button>
        </a>
      )}

      {hasText && (
        <p className="break-words whitespace-pre-wrap leading-relaxed">
          {message.text}
        </p>
      )}

      {isOwn ? (
        <div className="flex items-center gap-1.5 mt-1 text-[10px] select-none justify-end text-blue-200/70">
          {edited && <span className="italic">изм.</span>}
          <span className="tabular-nums">{timeString}</span>
          {showReadReceipt && message.isRead ? (
            <span className="inline-flex items-center text-sky-200" title="Прочитано">
              <FiCheck className="w-3 h-3" strokeWidth={3} />
              <FiCheck className="w-3 h-3 -ml-1.5" strokeWidth={3} />
            </span>
          ) : (
            <FiCheck className="w-3 h-3 text-blue-200/80" strokeWidth={3} />
          )}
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
  isPinned = false,
  onTogglePin,
  showPin = true,
  showReadReceipt = false,
}: {
  message: ChatMessage;
  isOwn: boolean;
  isEditing: boolean;
  isUpdating: boolean;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSaveEdit: (text: string) => Promise<void>;
  onDelete: () => void;
  onReply: () => void;
  onJumpToMessage: (id: string) => void;
  isPinned?: boolean;
  onTogglePin?: () => void;
  showPin?: boolean;
  showReadReceipt?: boolean;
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
        className={`max-w-[75%] min-w-0 relative flex items-center gap-2 flex-row-reverse ${
          isEditing ? "w-full" : ""
        }`}
      >
        <div
          className={`
            relative px-3 py-2 text-sm leading-relaxed
            bg-gradient-to-br from-blue-600 to-blue-700
            text-white rounded-md rounded-br-none
            border border-blue-500/30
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
              {isPinned && (
                <div className="mb-1 flex items-center gap-1 text-[10px] font-medium text-blue-100/80">
                  <MdPushPin className="h-3 w-3" />
                  Закреплено
                </div>
              )}
              {message.replyTo && (
                <ReplyPreviewInBubble
                  replyTo={message.replyTo}
                  onJump={onJumpToMessage}
                  isOwn={true}
                />
              )}
              <MessageContent
                message={message}
                edited={edited}
                isOwn={true}
                showReadReceipt={showReadReceipt}
              />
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
          <div
            className={`${HOVER_REVEAL} transition-opacity duration-150 shrink-0`}
          >
            <OwnMessageActionsMenu
              onEdit={onStartEdit}
              onDelete={onDelete}
              onReply={onReply}
              isPinned={isPinned}
              onTogglePin={onTogglePin}
              showPin={showPin}
              align="right"
            />
          </div>
        )}
      </div>
    </div>
  );
};

const OtherMessageBubble = ({
  message,
  onReply,
  onJumpToMessage,
  onToggleReaction,
  showReactions = true,
}: {
  message: ChatMessage;
  onToggleReaction?: (messageId: string, emoji: string) => void;
  onReply: () => void;
  onJumpToMessage: (id: string) => void;
  showReactions?: boolean;
}) => {
  const edited = wasEdited(message);
  const roleLabel = getRoleLabel(message.author.role);
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleSelectReaction = (emoji: string) => {
    onToggleReaction?.(message.id, emoji);
  };

  return (
    <div
      className="flex items-end gap-2 group mt-3 flex-row relative"
      id={`msg-${message.id}`}
    >
      <Avatar message={message} />
      <div className="max-w-[75%] min-w-0 relative flex flex-col items-start gap-0.5">
        <div className="relative px-3 py-2 text-sm leading-relaxed bg-gray-800/90 text-gray-100 rounded-md rounded-bl-none border border-gray-700/50 shadow-sm">
          <div className="flex items-center gap-2 flex-wrap mb-1 justify-start">
            <span className="text-xs font-semibold text-blue-300/90">
              {message.author.name}
            </span>
            {roleLabel && (
              <span
                className={`text-[10px] px-1.5 py-px rounded-sm font-medium whitespace-nowrap border ${getRoleBadgeClass(
                  message.author.role,
                )}`}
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
          {showReactions &&
            message.reactions &&
            message.reactions.length > 0 &&
            onToggleReaction && (
              <ReactionBar
                reactions={message.reactions}
                onToggle={(emoji) => onToggleReaction(message.id, emoji)}
              />
            )}

          <div
            className={`
              absolute -top-3 right-2 z-10
              flex items-center gap-0.5 p-0.5
              rounded border border-gray-700/70 bg-gray-900 shadow-lg shadow-black/40
              transition-opacity duration-150
              ${pickerOpen ? "opacity-100" : HOVER_REVEAL}
            `}
          >
            {showReactions && onToggleReaction && (
              <button
                onClick={() => setPickerOpen((v) => !v)}
                aria-label="Поставить реакцию"
                title="Реакция"
                className="flex h-6 w-6 items-center justify-center rounded text-xs text-gray-400 transition hover:bg-gray-800 hover:text-white"
              >
                🙂
              </button>
            )}
            <button
              onClick={onReply}
              className="flex h-6 items-center gap-1 rounded px-1.5 text-[11px] text-gray-400 transition hover:bg-gray-800 hover:text-white select-none"
            >
              <FiCornerUpLeft className="h-3 w-3" />
              Ответить
            </button>
          </div>

          {pickerOpen && showReactions && onToggleReaction && (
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

export interface MessageBubbleProps {
  message: ChatMessage;
  isOwn: boolean;
  isEditing: boolean;
  isUpdating: boolean;
  onToggleReaction?: (messageId: string, emoji: string) => void;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSaveEdit: (text: string) => Promise<void>;
  onDelete: () => void;
  onReply: (message: ChatMessage) => void;
  onJumpToMessage: (id: string) => void;
  isPinned?: boolean;
  onTogglePin?: () => void;
  showReactions?: boolean;
  showPin?: boolean;
  showReadReceipt?: boolean;
}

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
  isPinned = false,
  onTogglePin,
  showReactions = true,
  showPin = true,
  showReadReceipt = false,
}: MessageBubbleProps) => {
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
      isPinned={isPinned}
      onTogglePin={onTogglePin}
      showPin={showPin}
      showReadReceipt={showReadReceipt}
    />
  ) : (
    <OtherMessageBubble
      message={message}
      onReply={() => onReply(message)}
      onJumpToMessage={onJumpToMessage}
      onToggleReaction={onToggleReaction}
      showReactions={showReactions}
    />
  );
};
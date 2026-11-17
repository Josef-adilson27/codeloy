"use client"
import { useState } from "react";
import { FiCornerUpLeft } from "react-icons/fi";
import type { CommentNode } from "./types";
import { countComments, formatFullDate, getTimeAgo, wasEdited } from "./utils";
import { toast } from "sonner";


export const MAX_INDENT = 1;

export interface CommentControls {
  currentUserId: string;
  highlightedId: string | null;
  /** Комментарий, на который сейчас отвечают или который правят */
  activeId: string | null;
  newIds?: ReadonlySet<string>;
  canEdit: (comment: CommentNode) => boolean;
  canDelete: (comment: CommentNode) => boolean;
  onReply: (comment: CommentNode) => void;
  onEdit: (comment: CommentNode) => void;
  onDelete: (commentId: string) => Promise<void>;
  onJump: (commentId: string) => void;
  registerRef: (id: string, el: HTMLDivElement | null) => void;
}

interface CommentItemProps {
  comment: CommentNode;
  depth: number;
  controls: CommentControls;
}

export const CommentItem = ({ comment, depth, controls }: CommentItemProps) => {
  
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isOwn = comment.authorId === controls.currentUserId;
  const isNew = !isOwn && !!controls.newIds?.has(comment.id);
  const isActive = controls.activeId === comment.id;
  const isHighlighted = controls.highlightedId === comment.id;

  const replies = comment.replies ?? [];
  const repliesCount = countComments(replies);
  const showReplyChip = depth >= MAX_INDENT && !!comment.replyTo;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await controls.onDelete(comment.id);
      // Комментарий исчезнет после обновления списка
    } catch (error: any) {
      toast.error(error?.message || "Не удалось удалить комментарий");
      setIsDeleting(false);
      setConfirmingDelete(false);
    }
  };

  return (
    <div>
      <div
        ref={(el) => controls.registerRef(comment.id, el)}
        className={`flex items-start gap-2.5 rounded-xl px-1 py-1.5 transition-colors duration-500 ${
          isHighlighted ? "bg-blue-500/10" : isActive ? "bg-gray-800/40" : ""
        }`}
      >
        <img
          src={comment.user?.avatar || "/default-avatar.png"}
          alt=""
          className={`mt-0.5 shrink-0 rounded-full border border-gray-600 object-cover ${
            depth > 0 ? "h-7 w-7" : "h-8 w-8"
          }`}
        />

        <div className="flex min-w-0 flex-1 flex-col items-start">
          <div className="mb-0.5 flex max-w-full items-center gap-1.5 px-1 text-[11px]">
            <span className="truncate font-medium text-gray-300">
              {isOwn ? "Вы" : comment.user?.name || "Аноним"}
            </span>
            <span
              className="shrink-0 text-gray-500"
              title={formatFullDate(comment.createdAt)}
            >
              {getTimeAgo(comment.createdAt)}
              {wasEdited(comment) && " · изменён"}
            </span>
            {isNew && (
              <span className="shrink-0 rounded-full bg-blue-500/20 px-1.5 text-[9px] font-medium text-blue-300">
                новое
              </span>
            )}
          </div>

          <div
            className={`max-w-full rounded-2xl rounded-tl-md px-3 py-2 text-sm ${
              isOwn ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-100"
            } ${isNew ? "ring-1 ring-blue-400/50" : ""}`}
          >
            {showReplyChip && (
              <button
                type="button"
                onClick={() => controls.onJump(comment.replyTo!.commentId)}
                className={`mb-1 flex items-center gap-1 text-[11px] transition ${
                  isOwn
                    ? "text-blue-100/80 hover:text-white"
                    : "text-blue-400 hover:text-blue-300"
                }`}
              >
                <FiCornerUpLeft className="h-3 w-3" />
                {comment.replyTo!.userName}
              </button>
            )}
            <p className="whitespace-pre-wrap break-words">{comment.text}</p>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-3 px-1 text-[11px] text-gray-500">
            <button
              type="button"
              onClick={() => controls.onReply(comment)}
              className="transition hover:text-gray-300"
            >
              Ответить
            </button>

            {controls.canEdit(comment) && (
              <button
                type="button"
                onClick={() => controls.onEdit(comment)}
                className="transition hover:text-gray-300"
              >
                Изменить
              </button>
            )}

            {controls.canDelete(comment) && !confirmingDelete && (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="transition hover:text-red-400"
              >
                Удалить
              </button>
            )}

            {confirmingDelete && (
              <span className="flex items-center gap-2 text-gray-400">
                {repliesCount > 0
                  ? `Удалить вместе с ответами (${repliesCount})?`
                  : "Удалить?"}
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="text-red-400 transition hover:text-red-300 disabled:opacity-50"
                >
                  Да
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  disabled={isDeleting}
                  className="transition hover:text-gray-300 disabled:opacity-50"
                >
                  Нет
                </button>
              </span>
            )}
          </div>
        </div>
      </div>

      {replies.length > 0 && (
        <div
          className={
            depth < MAX_INDENT ? "ml-4 border-l border-gray-700/50 pl-3" : ""
          }
        >
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              controls={controls}
            />
          ))}
        </div>
      )}
    </div>
  );
};
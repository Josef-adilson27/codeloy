
import { VotingProjectComment } from "@/api/project_votes_api/chat/types";
import { FiCornerUpLeft, FiSend } from "react-icons/fi";

interface CommentItemProps {
  comment: VotingProjectComment;
  currentUserId: string;
  depth: number;
  replyingTo: string | null;
  replyText: string;
  highlightedId: string | null;
  onSetReplyingTo: (id: string | null) => void;
  onReplyTextChange: (text: string) => void;
  onSubmitReply: (parentId: string) => void;
  onDeleteComment?: (commentId: string) => void;
  onJumpToComment: (commentId: string) => void;
  getTimeAgo: (date: string) => string;
  registerRef: (id: string, el: HTMLDivElement | null) => void;
}

const MAX_VISUAL_INDENT = 6;

export const CommentItem = ({
  comment,
  currentUserId,
  depth,
  replyingTo,
  replyText,
  highlightedId,
  onSetReplyingTo,
  onReplyTextChange,
  onSubmitReply,
  onDeleteComment,
  onJumpToComment,
  getTimeAgo,
  registerRef,
}: CommentItemProps) => {
  const isOwn = comment.userId === currentUserId;
  const indent = Math.min(depth, MAX_VISUAL_INDENT);
  const isHighlighted = highlightedId === comment.id;

  return (
    <div
      className="group/comment"
      style={{ marginLeft: depth > 0 ? `${indent * 20}px` : 0 }}
    >
      <div
        ref={(el) => registerRef(comment.id, el)}
        className={`flex items-start gap-2.5 mt-2 rounded-lg transition-colors duration-500 ${
          isHighlighted ? "bg-blue-500/10 ring-1 ring-blue-500/30" : ""
        }`}
      >
        <img
          src={comment.user?.avatar || "/default-avatar.png"}
          alt={comment.user?.name || "Пользователь"}
          className="w-7 h-7 rounded-full object-cover border border-gray-600 shrink-0 mt-0.5"
        />
        <div className="flex-1 min-w-0 bg-gray-900/40 border border-gray-700/30 rounded-lg px-3 py-2">
          {/* Чип "кому адресован ответ" — только у ответов */}
          {comment.replyTo && (
            <button
              onClick={() => onJumpToComment(comment.replyTo!.commentId)}
              className="flex items-center gap-1 text-[10px] text-blue-400/80 hover:text-blue-300 transition mb-1"
            >
              <FiCornerUpLeft className="w-3 h-3" />
              Ответ пользователю{" "}
              <span className="font-medium">{comment.replyTo.userName}</span>
            </button>
          )}

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-gray-200 truncate">
              {comment.user?.name || "Аноним"}
            </span>
            <span className="text-[10px] text-gray-500 shrink-0">
              {getTimeAgo(comment.createdAt)}
            </span>
          </div>

          <p className="text-xs text-gray-400 mt-1 whitespace-pre-wrap break-words">
            {comment.text}
          </p>

          <div className="flex items-center gap-3 mt-1">
            <button
              onClick={() =>
                onSetReplyingTo(replyingTo === comment.id ? null : comment.id)
              }
              className="text-[10px] text-gray-500 hover:text-gray-300 transition"
            >
              Ответить
            </button>
            {isOwn && onDeleteComment && (
              <button
                onClick={() => onDeleteComment(comment.id)}
                className="text-[10px] text-red-400/70 hover:text-red-400 transition opacity-0 group-hover/comment:opacity-100"
              >
                Удалить
              </button>
            )}
          </div>

          {replyingTo === comment.id && (
            <div className="mt-2 flex items-end gap-2">
              <textarea
                value={replyText}
                onChange={(e) => onReplyTextChange(e.target.value)}
                placeholder={`Ответить ${comment.user?.name || ""}...`}
                rows={1}
                autoFocus
                className="
                  flex-1 resize-none bg-gray-900/60 border border-gray-700/40 rounded-lg
                  px-3 py-2 text-xs text-gray-200 placeholder-gray-500
                  focus:outline-none focus:border-gray-600/70 transition
                  max-h-24
                "
              />
              <button
                onClick={() => onSubmitReply(comment.id)}
                disabled={!replyText.trim()}
                className="
                  p-2 rounded-lg bg-gray-700/40 border border-gray-700 text-gray-300
                  hover:bg-gray-700/60 transition
                  disabled:opacity-40 disabled:cursor-not-allowed
                "
              >
                <FiSend className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {comment.replies.map((reply) => (
        <CommentItem
          key={reply.id}
          comment={reply}
          currentUserId={currentUserId}
          depth={depth + 1}
          replyingTo={replyingTo}
          replyText={replyText}
          highlightedId={highlightedId}
          onSetReplyingTo={onSetReplyingTo}
          onReplyTextChange={onReplyTextChange}
          onSubmitReply={onSubmitReply}
          onDeleteComment={onDeleteComment}
          onJumpToComment={onJumpToComment}
          getTimeAgo={getTimeAgo}
          registerRef={registerRef}
        />
      ))}
    </div>
  );
};
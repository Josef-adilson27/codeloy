"use client";
import { useRef, useState } from "react";
import {
  FiChevronDown,
  FiChevronUp,
  FiMessageSquare,
  FiSend,
} from "react-icons/fi";
import { CommentItem } from "./CommentItem";
import { VotingProjectComment } from "@/api/project_votes_api/chat/types";

interface CommentsSectionProps {
  projectId: string;
  comments: VotingProjectComment[] | undefined;
  currentUserId: string;
  onSubmitComment?: (
    projectId: string,
    text: string,
    parentId?: string,
  ) => void;
  onDeleteComment?: (commentId: string) => void;
}

export const CommentsSection = ({
  projectId,
  comments,
  currentUserId,
  onSubmitComment,
  onDeleteComment,
}: CommentsSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const commentRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  if (!comments) {
    return null;
  }

  const safeComments = Array.isArray(comments) ? comments : [];

  const registerRef = (id: string, el: HTMLDivElement | null) => {
    if (el) commentRefs.current.set(id, el);
    else commentRefs.current.delete(id);
  };

  const handleJumpToComment = (commentId: string) => {
    const el = commentRefs.current.get(commentId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlightedId(commentId);
    // Подсветка гаснет сама через пару секунд
    setTimeout(() => setHighlightedId(null), 2000);
  };

  // Считаем общее число комментариев по всему дереву, а не только верхний уровень
  const countAll = (list: VotingProjectComment[]): number =>
    list.reduce((sum, c) => sum + 1 + countAll(c.replies || []), 0);
  const count = countAll(safeComments);

  const getTimeAgo = (date: string) => {
    if (!date) return "";
    const diff = Date.now() - new Date(date).getTime();
    if (Number.isNaN(diff)) return "";
    const minutes = Math.floor(diff / (1000 * 60));
    if (minutes < 1) return "только что";
    if (minutes < 60) return `${minutes} мин. назад`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} ч. назад`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} д. назад`;
    return new Date(date).toLocaleDateString("ru-RU");
  };

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmitComment?.(projectId, trimmed);
    setText("");
  };

  const handleSubmitReply = (parentId: string) => {
    const trimmed = replyText.trim();
    if (!trimmed) return;
    onSubmitComment?.(projectId, trimmed, parentId);
    setReplyText("");
    setReplyingTo(null);
  };

  return (
    <div className="mt-4 pt-3 border-t border-gray-700/30">
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center justify-between w-full group"
      >
        <span className="flex items-center gap-2 text-xs text-gray-400 group-hover:text-gray-200 transition">
          <FiMessageSquare className="w-4 h-4" />
          Комментарии
          {count > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-gray-700/50 text-[10px] text-gray-300">
              {count}
            </span>
          )}
        </span>
        {isOpen ? (
          <FiChevronUp className="w-4 h-4" />
        ) : (
          <FiChevronDown className="w-4 h-4" />
        )}
      </button>

      {isOpen && (
        <div className="mt-3 space-y-1">
          {count === 0 ? (
            <p className="text-xs text-gray-500 italic py-2">
              Комментариев пока нет. Будьте первым!
            </p>
          ) : (
            <div className="max-h-96 overflow-y-auto pr-1">
              {safeComments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  currentUserId={currentUserId}
                  depth={0}
                  replyingTo={replyingTo}
                  replyText={replyText}
                  highlightedId={highlightedId}
                  onSetReplyingTo={setReplyingTo}
                  onReplyTextChange={setReplyText}
                  onSubmitReply={handleSubmitReply}
                  onDeleteComment={onDeleteComment}
                  onJumpToComment={handleJumpToComment}
                  getTimeAgo={getTimeAgo}
                  registerRef={registerRef}
                />
              ))}
            </div>
          )}

          {onSubmitComment && (
            <div className="flex items-end gap-2 pt-2">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Написать комментарий..."
                rows={1}
                className="
                  flex-1 resize-none bg-gray-900/60 border border-gray-700/40 rounded-lg
                  px-3 py-2 text-xs text-gray-200 placeholder-gray-500
                  focus:outline-none focus:border-gray-600/70 transition
                  max-h-24
                "
              />
              <button
                onClick={handleSubmit}
                disabled={!text.trim()}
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
      )}
    </div>
  );
};

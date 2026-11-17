import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiMessageSquare } from "react-icons/fi";
import { CommentComposer } from "./CommentComposer";
import { CommentItem, type CommentControls } from "./CommentItem";
import type { CommentNode, ComposerMode } from "./types";
import { flattenComments } from "./utils";

interface CommentThreadProps {
  comments: CommentNode[];
  currentUserId: string;
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;

  onCreate: (text: string, parentId?: string) => Promise<void>;
  onUpdate: (commentId: string, text: string) => Promise<void>;
  onDelete: (commentId: string) => Promise<void>;

  /** По умолчанию править и удалять можно только свои */
  canEdit?: (comment: CommentNode) => boolean;
  canDelete?: (comment: CommentNode) => boolean;

  /** Идентификаторы комментариев, помеченных «новое» */
  newIds?: ReadonlySet<string>;
  /** Смена значения возвращает список к концу: например, при повторном открытии панели */
  scrollKey?: string | number;

  placeholder?: string;
  emptyText?: string;
  maxLength?: number;
  className?: string;
  listClassName?: string;
  composerClassName?: string;
}

const Skeleton = () => (
  <div className="animate-pulse space-y-4" aria-hidden>
    {[0, 1, 2].map((i) => (
      <div key={i} className="flex gap-2.5">
        <div className="h-8 w-8 shrink-0 rounded-full bg-gray-800" />
        <div className="flex-1 space-y-2">
          <div className="h-2.5 w-24 rounded bg-gray-800" />
          <div
            className={`h-9 rounded-2xl bg-gray-800 ${
              i === 1 ? "w-3/5" : "w-4/5"
            }`}
          />
        </div>
      </div>
    ))}
  </div>
);

export const CommentThread = ({
  comments,
  currentUserId,
  isLoading = false,
  isError = false,
  onRetry,
  onCreate,
  onUpdate,
  onDelete,
  canEdit,
  canDelete,
  newIds,
  scrollKey,
  placeholder = "Написать комментарий...",
  emptyText = "Комментариев пока нет. Начните обсуждение!",
  maxLength = 2000,
  className = "",
  listClassName = "",
  composerClassName = "",
}: CommentThreadProps) => {
  const [mode, setMode] = useState<ComposerMode>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, HTMLDivElement>());
  const highlightTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const initialScrolledRef = useRef(false);
  const knownIdsRef = useRef<Set<string>>(new Set());
  const justSentRef = useRef(false);

  const flat = useMemo(() => flattenComments(comments), [comments]);

  useEffect(() => () => clearTimeout(highlightTimer.current), []);

  // Комментарий, на который отвечали или который правили, удалён
  // (в том числе кем-то другим): сбрасываем режим
  useEffect(() => {
    if (mode && !flat.some((c) => c.id === mode.comment.id)) setMode(null);
  }, [flat, mode]);

  // ============================================
  // Прокрутка: к концу при открытии и к своему новому комментарию
  // (ответ рисуется под родителем, поэтому "вниз" его не найдёт)
  // ============================================
  useEffect(() => {
    initialScrolledRef.current = false;
  }, [scrollKey]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || isLoading) return;

    const ids = new Set(flat.map((c) => c.id));

    if (!initialScrolledRef.current) {
      initialScrolledRef.current = true;
      knownIdsRef.current = ids;
      list.scrollTop = list.scrollHeight;
      return;
    }

    if (justSentRef.current) {
      const mine = flat.find(
        (c) => !knownIdsRef.current.has(c.id) && c.authorId === currentUserId,
      );
      if (mine) {
        justSentRef.current = false;
        itemRefs.current
          .get(mine.id)
          ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
    knownIdsRef.current = ids;
  }, [flat, isLoading, currentUserId, scrollKey]);

  const registerRef = useCallback((id: string, el: HTMLDivElement | null) => {
    if (el) itemRefs.current.set(id, el);
    else itemRefs.current.delete(id);
  }, []);

  const handleJump = useCallback((id: string) => {
    const el = itemRefs.current.get(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlightedId(id);
    clearTimeout(highlightTimer.current);
    highlightTimer.current = setTimeout(() => setHighlightedId(null), 2000);
  }, []);

  // ============================================
  // Отправка: правка, ответ или новый комментарий
  // ============================================
  const handleSubmit = async (text: string) => {
    if (mode?.type === "edit") {
      if (text !== mode.comment.text) await onUpdate(mode.comment.id, text);
      setMode(null);
      return;
    }

    justSentRef.current = true;
    try {
      await onCreate(text, mode?.type === "reply" ? mode.comment.id : undefined);
    } catch (error) {
      justSentRef.current = false;
      throw error;
    }
    setMode(null);
  };

  const controls: CommentControls = {
    currentUserId,
    highlightedId,
    activeId: mode?.comment.id ?? null,
    newIds,
    canEdit: canEdit ?? ((c) => c.authorId === currentUserId),
    canDelete: canDelete ?? ((c) => c.authorId === currentUserId),
    onReply: (c) =>
      setMode(
        mode?.type === "reply" && mode.comment.id === c.id
          ? null
          : { type: "reply", comment: c },
      ),
    onEdit: (c) => setMode({ type: "edit", comment: c }),
    onDelete: async (id) => {
      await onDelete(id);
    },
    onJump: handleJump,
    registerRef,
  };

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div ref={listRef} className={`min-h-0 overflow-y-auto ${listClassName}`}>
        {isLoading ? (
          <Skeleton />
        ) : isError && comments.length === 0 ? (
          <div className="flex items-center justify-center gap-2 py-6 text-xs text-gray-500">
            Не удалось загрузить комментарии
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="text-blue-400 transition hover:text-blue-300"
              >
                Повторить
              </button>
            )}
          </div>
        ) : comments.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800/70">
              <FiMessageSquare className="h-4 w-4 text-gray-500" />
            </div>
            <p className="max-w-[220px] text-xs text-gray-500">{emptyText}</p>
          </div>
        ) : (
          <div className="space-y-1">
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                depth={0}
                controls={controls}
              />
            ))}
          </div>
        )}
      </div>

      <CommentComposer
        className={`shrink-0 ${composerClassName}`}
        mode={mode}
        onCancelMode={() => setMode(null)}
        onSubmit={handleSubmit}
        onJumpToComment={handleJump}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={isLoading}
      />
    </div>
  );
};
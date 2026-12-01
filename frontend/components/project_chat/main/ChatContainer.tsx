"use client";
import {
  usePinMessage,
  usePinnedMessage,
  useProjectChat,
  useToggleReaction,
  useUnpinMessage,
} from "@/api/project-chat/project_chat.hooks";
import { MessageResponseDto } from "@/api/project-chat/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import { PinnedBar } from "../ui/PinnedBar";
import { ChatMessage } from "@/components/ui/chat/types";
import { getDayKey } from "@/components/ui/chat/input/utils";
import { DayDivider } from "@/components/ui/chat/input/DayDivider";
import { MessageBubble } from "@/components/ui/chat/MessageBubble";
import { ChatEmptyState } from "@/components/ui/chat/ChatEmptyState";
import { MessageInput } from "@/components/ui/chat/input/MessageInput";

const MAX_JUMP_PAGES = 10;

const nextFrame = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

export const ChatContainer = () => {

  const { selectedProjectId, projects } = useProjectChatContext();
  const projectId = selectedProjectId || "";
  const project = projects.find((p) => p.id === selectedProjectId);

  const {
    messages,
    isLoading,
    isConnected,
    sendMessage,
    isSending,
    deleteMessage,
    updateMessage,
    isUpdating,
    hasNextPage,
    isFetchingNextPage,
    loadMore,
  } = useProjectChat(projectId);

  const { user } = useAppUserData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);


  const toggleReaction = useToggleReaction();
  const { data: pinned } = usePinnedMessage(selectedProjectId ?? "");
  const pinMessage = usePinMessage();
  const unpinMessage = useUnpinMessage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  

  const pendingRestoreRef = useRef<{
    scrollHeight: number;
    scrollTop: number;
  } | null>(null);
  const lastProjectIdRef = useRef<string | null>(null);
  const lastMessageIdRef = useRef<string | null>(null);
  const hasNextPageRef = useRef(hasNextPage);
  const jumpingRef = useRef(false);
  const highlightTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    hasNextPageRef.current = hasNextPage;
  }, [hasNextPage]);

  useEffect(() => () => clearTimeout(highlightTimer.current), []);

  const displayMessages = useMemo(
    () =>
      [...messages].sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      ),
    [messages],
  );

  // ============================================
  // Скролл
  // ============================================
  const handleLoadMore = async () => {
    const el = scrollRef.current;
    if (el) {
      pendingRestoreRef.current = {
        scrollHeight: el.scrollHeight,
        scrollTop: el.scrollTop,
      };
    }
    try {
      await loadMore();
    } catch {
      pendingRestoreRef.current = null;
    }
  };

  // useLayoutEffect: позиция корректируется до отрисовки кадра, без мерцания
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    // 1. Подгрузили старые сообщения: остаёмся на том же месте
    if (pendingRestoreRef.current) {
      const { scrollHeight, scrollTop } = pendingRestoreRef.current;
      el.scrollTop = el.scrollHeight - scrollHeight + scrollTop;
      pendingRestoreRef.current = null;
      return;
    }

    const last = displayMessages[displayMessages.length - 1];
    const lastId = last?.id ?? null;

    // 2. Открыли чат или сменили проект: сразу вниз
    if (lastProjectIdRef.current !== selectedProjectId) {
      lastProjectIdRef.current = selectedProjectId ?? null;
      lastMessageIdRef.current = lastId;
      el.scrollTop = el.scrollHeight;
      return;
    }

    // 3. Новое сообщение в конце: вниз, если оно своё или читатель и так внизу
    if (lastId && lastId !== lastMessageIdRef.current) {
      lastMessageIdRef.current = lastId;
      const distanceFromBottom =
        el.scrollHeight - el.scrollTop - el.clientHeight;
      if (last.authorId === user.id || distanceFromBottom < 150) {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [displayMessages, selectedProjectId, user.id]);

  // ============================================
  // Переход к сообщению: подгружает историю, пока не найдёт
  // ============================================
  const handleJumpToMessage = useCallback(
    async (id: string) => {
      if (jumpingRef.current) return;
      jumpingRef.current = true;

      try {
        const find = () => document.getElementById(`msg-${id}`);
        let el = find();

        // Закреплённое может лежать в старой истории, которая ещё не подгружена
        for (
          let i = 0;
          !el && hasNextPageRef.current && i < MAX_JUMP_PAGES;
          i++
        ) {
          await loadMore();
          await nextFrame();
          el = find();
        }

        if (!el) {
          toast.error("Сообщение не найдено в загруженной истории");
          return;
        }

        el.scrollIntoView({ behavior: "smooth", block: "center" });
        setHighlightedId(id);
        clearTimeout(highlightTimer.current);
        highlightTimer.current = setTimeout(() => setHighlightedId(null), 1800);
      } catch {
        toast.error("Не удалось загрузить историю");
      } finally {
        jumpingRef.current = false;
      }
    },
    [loadMore],
  );

  // ============================================
  // Действия
  // ============================================
  const onToggleReaction = (messageId: string, emoji: string) => {
    toggleReaction.mutate({ messageId, emoji });
  };

  const handleUpdateMessage = async (messageId: string, content: string) => {
    if (!content.trim()) return;
    updateMessage(messageId, content.trim());
    setEditingId(null);
  };

  const handleDeleteClick = (messageId: string) => {
    if (confirm("Удалить это сообщение?")) {
      deleteMessage(messageId);
    }
  };

  const handleReply = (message: ChatMessage) => {
    setReplyingTo(message);
  };

  const handleTogglePin = (message: MessageResponseDto) => {
    if (pinned?.id === message.id) unpinMessage.mutate(message.id);
    else pinMessage.mutate(message.id);
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500">
        <span className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mr-2" />
        Загрузка...
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col ">
      {!isConnected && (
        <div className="px-4 py-1.5 bg-yellow-500/10 border-b border-yellow-500/20 text-center">
          <span className="text-[11px] text-yellow-400">
            Соединение потеряно — переподключение...
          </span>
        </div>
      )}

      {/* Одна панель над списком, а не по экземпляру на каждое сообщение */}
      <PinnedBar
        message={pinned}
        isUnpinning={unpinMessage.isPending}
        onJump={handleJumpToMessage}
        onUnpin={(id) => unpinMessage.mutate(id)}
      />
      <div
        ref={scrollRef}
        style={{ overflowAnchor: "none" }}
        className="flex-1 overflow-y-auto custom-scroll px-4 py-3"
      >
        {hasNextPage && (
          // Фиксированная высота: смена текста кнопки не двигает контент
          <div className="flex justify-center items-center h-10">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isFetchingNextPage}
              className="
                px-4 py-1.5 rounded-lg text-xs min-w-[130px] h-8
                bg-blue-600/20 border border-blue-600/40
                text-blue-300 hover:bg-blue-600/30 hover:text-blue-100
                transition
                disabled:opacity-50 disabled:cursor-not-allowed
                flex items-center justify-center gap-2
              "
            >
              {isFetchingNextPage ? (
                <>
                  <span className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                  Загрузка...
                </>
              ) : (
                "Загрузить ещё"
              )}
            </button>
          </div>
        )}

        {displayMessages.length !== 0 ? (
          displayMessages.map((msg, idx) => {
            const prevMessage = displayMessages[idx - 1];
            const showDayDivider =
              !prevMessage ||
              getDayKey(prevMessage.createdAt) !== getDayKey(msg.createdAt);

            return (
              <div
                key={msg.id}
                className={`rounded-xl transition-colors duration-500 ${
                  highlightedId === msg.id ? "bg-blue-500/10" : ""
                }`}
              >
                {showDayDivider && (
                  <DayDivider date={new Date(msg.createdAt)} />
                )}
                <MessageBubble
                  message={msg}
                  isOwn={msg.authorId === user.id}
                  isEditing={editingId === msg.id}
                  isPinned={pinned?.id === msg.id}
                  onTogglePin={() => handleTogglePin(msg)}
                  onToggleReaction={onToggleReaction}
                  isUpdating={isUpdating}
                  onStartEdit={() => setEditingId(msg.id)}
                  onCancelEdit={() => setEditingId(null)}
                  onSaveEdit={(text) => handleUpdateMessage(msg.id, text)}
                  onDelete={() => handleDeleteClick(msg.id)}
                  onReply={handleReply}
                  onJumpToMessage={handleJumpToMessage}
                />
              </div>
            );
          })
        ) : (
          <ChatEmptyState
            projectName={project?.name}
            memberCount={project?.participantsCount}
          />
        )}
        <div ref={bottomRef} />
      </div>

      <MessageInput
        onSendMessage={(data) => sendMessage({ ...data, projectId })}
        isDisabled={!isConnected}
        isSending={isSending}
        placeholder={
          isSending
            ? "Отправка..."
            : isConnected
              ? "Напишите сообщение..."
              : "Ожидание соединения..."
        }
        replyingTo={replyingTo}
        onCancelReply={() => setReplyingTo(null)}
      />
    </div>
  );
};


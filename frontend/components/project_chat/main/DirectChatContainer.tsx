"use client";

import { useDirectChat } from "@/api/direct_chat/direct_chat.hooks";
import { DirectMessageResponseDto } from "@/api/direct_chat/types";
import { ChatEmptyState } from "@/components/ui/chat/ChatEmptyState";

import { MessageInput } from "@/components/ui/chat/input/MessageInput";
import { MessageBubble } from "@/components/ui/chat/MessageBubble";
import { ChatMessage } from "@/components/ui/chat/types";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { toast } from "sonner";
import { ChatMessagesSkeleton } from "@/components/skeletons/ChatPageSkeleton";
import { getDayKey, getRoleBadgeClass, getRoleLabel } from "@/components/ui/chat/input/utils";
import { DayDivider } from "@/components/ui/chat/input/DayDivider";

const MAX_JUMP_PAGES = 10;

const nextFrame = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

const toChatMessage = (m: DirectMessageResponseDto): ChatMessage => ({
  id: m.id,
  text: m.text,
  authorId: m.senderId,
  imageUrl: m.imageUrl,
  fileUrl: m.fileUrl,
  fileName: m.fileName,
  fileSize: m.fileSize,
  fileMimeType: m.fileMimeType,
  type: m.type,
  createdAt: m.createdAt,
  updatedAt: m.updatedAt,
  author: m.sender,
  replyTo: m.replyTo
    ? {
        id: m.replyTo.id,
        text: m.replyTo.text,
        type: m.replyTo.type,
        authorName: m.replyTo.senderName,
      }
    : null,
  isRead: m.isRead,
});

export const DirectChatContainer = () => {
  const { selectedPeerId, selectedPeer } = useProjectChatContext();
  const peerId = selectedPeerId || "";

  const {
    messages,
    isLoading,
    isConnected,
    sendMessage,
    isSending,
    deleteMessage,
    updateMessage,
    isUpdating,
    markAsRead,
    hasNextPage,
    isFetchingNextPage,
    loadMore,
  } = useDirectChat(peerId);

  const { user } = useAppUserData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const pendingRestoreRef = useRef<{
    scrollHeight: number;
    scrollTop: number;
  } | null>(null);
  const lastPeerIdRef = useRef<string | null>(null);
  const lastMessageIdRef = useRef<string | null>(null);
  const lastMarkedReadMsgIdRef = useRef<string | null>(null);
  const hasNextPageRef = useRef(hasNextPage);
  const jumpingRef = useRef(false);
  const highlightTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    hasNextPageRef.current = hasNextPage;
  }, [hasNextPage]);

  useEffect(() => () => clearTimeout(highlightTimer.current), []);

  useEffect(() => {
    setEditingId(null);
    setReplyingTo(null);
  }, [peerId]);

  const displayMessages = useMemo(
    () =>
      [...messages]
        .sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        )
        .map(toChatMessage),
    [messages],
  );

  // Отмечаем входящие сообщения прочитанными при открытом диалоге
  useEffect(() => {
    if (!peerId || messages.length === 0) return;
    const unreadIncoming = messages.filter(
      (m) => m.senderId === peerId && !m.isRead,
    );
    const newestUnread = unreadIncoming[unreadIncoming.length - 1];
    if (
      newestUnread &&
      lastMarkedReadMsgIdRef.current !== newestUnread.id
    ) {
      lastMarkedReadMsgIdRef.current = newestUnread.id;
      markAsRead();
    }
  }, [peerId, messages, markAsRead]);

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

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (pendingRestoreRef.current) {
      const { scrollHeight, scrollTop } = pendingRestoreRef.current;
      el.scrollTop = el.scrollHeight - scrollHeight + scrollTop;
      pendingRestoreRef.current = null;
      return;
    }

    const last = displayMessages[displayMessages.length - 1];
    const lastId = last?.id ?? null;

    if (lastPeerIdRef.current !== selectedPeerId) {
      lastPeerIdRef.current = selectedPeerId ?? null;
      lastMessageIdRef.current = lastId;
      el.scrollTop = el.scrollHeight;
      return;
    }

    if (lastId && lastId !== lastMessageIdRef.current) {
      lastMessageIdRef.current = lastId;
      const distanceFromBottom =
        el.scrollHeight - el.scrollTop - el.clientHeight;
      if (last.authorId === user.id || distanceFromBottom < 150) {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [displayMessages, selectedPeerId, user.id]);

  const handleJumpToMessage = useCallback(
    async (id: string) => {
      if (jumpingRef.current) return;
      jumpingRef.current = true;

      try {
        const find = () => document.getElementById(`msg-${id}`);
        let el = find();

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

  const roleLabel = getRoleLabel(selectedPeer?.role);

  if (isLoading) {
    return <ChatMessagesSkeleton />;
  }

  return (
    <div className="flex-1 flex flex-col">
      {!isConnected && (
        <div className="px-4 py-1.5 bg-yellow-500/10 border-b border-yellow-500/20 text-center">
          <span className="text-[11px] text-yellow-400">
            Соединение потеряно — переподключение...
          </span>
        </div>
      )}

      {/* Заголовок личного диалога */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-800/60 bg-gray-900/80 backdrop-blur-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            {selectedPeer?.avatar ? (
              <Image
                src={selectedPeer.avatar}
                alt={selectedPeer.name}
                width={38}
                height={38}
                unoptimized
                className="w-9 h-9 rounded-full object-cover ring-2 ring-gray-800"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-blue-950/70 border border-blue-800/50 flex items-center justify-center text-xs font-semibold text-blue-200">
                {(selectedPeer?.name || "DM").slice(0, 2).toUpperCase()}
              </div>
            )}
            {selectedPeer?.isOnline && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-gray-900" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white truncate">
                {selectedPeer?.name || "Личный диалог"}
              </span>
              {roleLabel && (
                <span
                  className={`text-[10px] px-1.5 py-px rounded-sm font-medium border ${getRoleBadgeClass(
                    selectedPeer?.role,
                  )}`}
                >
                  {roleLabel}
                </span>
              )}
            </div>
            <p className="text-[11px] text-gray-500">
              {selectedPeer?.isOnline ? "В сети" : "Личные сообщения"}
            </p>
          </div>
        </div>

        {selectedPeerId && (
          <Link
            href={`/profile/search/user/${selectedPeerId}`}
            className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-blue-300 px-2.5 py-1.5 rounded-lg hover:bg-gray-800/50 transition"
          >
            Профиль
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {/* Лента сообщений */}
      <div
        ref={scrollRef}
        style={{ overflowAnchor: "none" }}
        className="flex-1 overflow-y-auto custom-scroll px-4 py-3"
      >
        {hasNextPage && (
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
                  isUpdating={isUpdating}
                  onStartEdit={() => setEditingId(msg.id)}
                  onCancelEdit={() => setEditingId(null)}
                  onSaveEdit={(text) => handleUpdateMessage(msg.id, text)}
                  onDelete={() => handleDeleteClick(msg.id)}
                  onReply={setReplyingTo}
                  onJumpToMessage={handleJumpToMessage}
                  showReactions={false}
                  showPin={false}
                  showReadReceipt={true}
                />
              </div>
            );
          })
        ) : (
          <ChatEmptyState
            title={
              selectedPeer?.name
                ? `Диалог с ${selectedPeer.name}`
                : "Личные сообщения"
            }
            subtitle="Напишите первое сообщение. Здесь вы можете напрямую обсудить задачи проекта, договориться о звонке или поделиться файлами."
            showHints={false}
          />
        )}
        <div ref={bottomRef} />
      </div>

      <MessageInput
        onSendMessage={(data) => sendMessage(data)}
        isDisabled={!isConnected || !peerId}
        isSending={isSending}
        placeholder={
          isSending
            ? "Отправка..."
            : isConnected
              ? "Напишите личное сообщение..."
              : "Ожидание соединения..."
        }
        replyingTo={replyingTo}
        onCancelReply={() => setReplyingTo(null)}
      />
    </div>
  );
};

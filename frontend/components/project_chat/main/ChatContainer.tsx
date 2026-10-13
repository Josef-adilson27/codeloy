// components/chat/ProjectChatWindow.tsx
"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

import { MessageInput } from "../input/MessageInput";

import {
  useProjectChat,
  useToggleReaction,
} from "@/api/project_chat/project_chat.hooks";
import { formatDate } from "@/helpers/helpers";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { MessageResponseDto } from "@/api/project_chat/types";
import { MessageBubble } from "../messages/MessageBubble";
import { DayDivider } from "../messages/DayDivider";
import { getDayKey } from "../utils/utils";

export const ChatContainer = () => {
  const { selectedProjectId } = useProjectChatContext();

  const {
    messages,
    isLoading,
    isConnected,
    sendMessage,
    isSending,
    deleteMessage,
    isDeleting,
    updateMessage,
    isUpdating,
    hasNextPage,
    isFetchingNextPage,
    loadMore,
  } = useProjectChat(selectedProjectId || "");

  const { user } = useAppUserData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<MessageResponseDto | null>(null);

  const toggleReaction = useToggleReaction();

  const scrollRef = useRef<HTMLDivElement>(null);

  const handleLoadMore = async () => {
    const el = scrollRef.current;
    if (!el) return;

    const prevScrollHeight = el.scrollHeight;
    const prevScrollTop = el.scrollTop;

    await loadMore();

    // После того как React отрендерит новые сообщения
    requestAnimationFrame(() => {
      const newScrollHeight = el.scrollHeight;
      el.scrollTop = prevScrollTop + (newScrollHeight - prevScrollHeight);
    });
  };

  const onToggleReaction = (messageId: string, emoji: string) => {
    toggleReaction.mutateAsync({
      messageId: messageId,
      emoji: emoji,
    });
  };

  const handleUpdateMessage = async (messageId: string, content: string) => {
    if (!content.trim()) return;
    updateMessage(messageId, content.trim());
    setEditingId(null);
  };

  const handleJumpToMessage = (id: string) => {
    const el = document.getElementById(`msg-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleDeleteClick = (messageId: string) => {
    if (confirm("Удалить это сообщение?")) {
      deleteMessage(messageId);
    }
  };

  const handleReply = (message: MessageResponseDto) => {
    setReplyingTo(message);
  };

  const bottomRef = useRef<HTMLDivElement>(null);

  const displayMessages = useMemo(
    () =>
      [...messages].sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      ),
    [messages],
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayMessages.length, selectedProjectId]);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500">
        <span className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mr-2" />
        Загрузка...
      </div>
    );
  }

  if (!selectedProjectId) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="text-6xl mb-4">💬</div>
          <p className="text-lg font-medium text-gray-400">Выберите проект</p>
        </div>
      </div>
    );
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

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto custom-scroll px-4 py-3 space-y-2"
      >
        {hasNextPage && (
          <div className="flex justify-center py-3">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isFetchingNextPage}
              className="
        px-4 py-1.5 rounded-lg text-xs
        bg-blue-600/20 border border-blue-600/40
        text-blue-300 hover:bg-blue-600/30 hover:text-blue-100
        transition
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center gap-2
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
        {displayMessages.map((msg, idx) => {
          const prevMessage = displayMessages[idx - 1];
          const showDayDivider =
            !prevMessage ||
            getDayKey(prevMessage.createdAt) !== getDayKey(msg.createdAt);

          return (
            <div key={msg.id}>
              {showDayDivider && <DayDivider date={new Date(msg.createdAt)} />}

              <MessageBubble
                message={msg}
                isOwn={msg.authorId === user.id}
                isEditing={editingId === msg.id}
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
        })}
        <div ref={bottomRef} />
      </div>
      <MessageInput
        projectId={selectedProjectId}
        onSendMessage={sendMessage}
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

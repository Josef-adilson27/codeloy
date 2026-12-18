"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { FiArrowUpRight, FiUsers } from "react-icons/fi";
import { toast } from "sonner";
import type { ChatMessage } from "@/api/project-chat/types";

import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { ChatEmptyState } from "@/components/ui/chat/empty/ChatEmptyState";
import { MessageInput } from "@/components/ui/chat/input/MessageInput";
import { getDayKey } from "@/components/ui/chat/input/utils";
import { DayDivider } from "@/components/ui/chat/messages/DayDivider";
import { MessageBubble } from "@/components/ui/chat/messages/MessageBubble";
import { PinnedBar } from "@/components/ui/chat/messages/PinnedBar";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { TeamDto, TeamMessageDto } from "@/api/team/types";
import { usePinnedTeamMessage, usePinTeamMessage, useTeamChat, useToggleTeamReaction, useUnpinTeamMessage } from "@/api/team/team.hooks";

const MAX_JUMP_PAGES = 10;

const nextFrame = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

const toChatMessage = (m: TeamMessageDto): ChatMessage => ({
  id: m.id,
  text: m.text,
  authorId: m.authorId,
  imageUrl: m.imageUrl,
  fileUrl: m.fileUrl,
  fileName: m.fileName,
  fileSize: m.fileSize,
  fileMimeType: m.fileMimeType,
  type: m.type,
  createdAt: m.createdAt,
  updatedAt: m.updatedAt,
  author: m.author,
  replyTo: m.replyTo,
  reactions: m.reactions,
});

interface TeamChatPanelProps {
  team: TeamDto;
}

export const TeamChatPanel = ({ team }: TeamChatPanelProps) => {
  const teamId = team.id;
  const { user } = useAppUserData();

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
  } = useTeamChat(teamId);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const toggleReaction = useToggleTeamReaction();
  const { data: pinned } = usePinnedTeamMessage(teamId);
  const pinMessage = usePinTeamMessage(teamId);
  const unpinMessage = useUnpinTeamMessage(teamId);

  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const pendingRestoreRef = useRef<{
    scrollHeight: number;
    scrollTop: number;
  } | null>(null);
  const lastTeamIdRef = useRef<string | null>(null);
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

  useEffect(() => {
    setEditingId(null);
    setReplyingTo(null);
  }, [teamId]);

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

    if (lastTeamIdRef.current !== teamId) {
      lastTeamIdRef.current = teamId;
      lastMessageIdRef.current = lastId;
      el.scrollTop = el.scrollHeight;
      return;
    }

    if (lastId && lastId !== lastMessageIdRef.current) {
      lastMessageIdRef.current = lastId;
      const distanceFromBottom =
        el.scrollHeight - el.scrollTop - el.clientHeight;
      if (last.authorId === user?.id || distanceFromBottom < 150) {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [displayMessages, teamId, user?.id]);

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

  const canManagePins = team.myRole === "OWNER" || team.myRole === "ADMIN";

  const pinnedForBar = pinned
    ? {
        id: pinned.id,
        text: pinned.text,
        projectId: pinned.teamId,
        authorId: pinned.authorId,
        imageUrl: pinned.imageUrl,
        fileUrl: pinned.fileUrl,
        fileName: pinned.fileName,
        fileSize: pinned.fileSize,
        fileMimeType: pinned.fileMimeType,
        type: pinned.type,
        createdAt: new Date(pinned.createdAt),
        updatedAt: new Date(pinned.updatedAt),
        author: pinned.author,
      }
    : null;

  if (isLoading) {
    return <SkeletonFactory type="chat.messages" />;
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 h-full">
      {!isConnected && (
        <div className="px-4 py-1.5 bg-yellow-500/10 border-b border-yellow-500/20 text-center shrink-0">
          <span className="text-[11px] text-yellow-400">
            Соединение потеряно — переподключение...
          </span>
        </div>
      )}

      {/* Шапка чата команды внутри Проектного чата */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-gray-800/60 bg-gray-900/80 backdrop-blur-sm shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-blue-950/70 border border-blue-800/50 flex items-center justify-center text-xs font-semibold text-blue-200 shrink-0">
            {team.name.slice(0, 2).toUpperCase()}
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-white truncate">
              {team.name}
            </h2>
            <p className="text-[11px] text-gray-400 truncate tabular-nums">
              Участников: {team.membersCount} · Сообщений: {displayMessages.length}
            </p>
          </div>
        </div>

        <Link
          href={`/profile/teams/${team.id}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-gray-300 hover:text-white bg-gray-800/60 hover:bg-gray-800 border border-gray-700/60 transition shrink-0 whitespace-nowrap"
        >
          <FiUsers className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">О команде</span>
          <FiArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
        </Link>
      </div>

      <PinnedBar
        message={pinnedForBar}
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
          <div className="flex justify-center items-center h-10">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isFetchingNextPage}
              className="px-4 py-1.5 rounded-lg text-xs min-w-[130px] h-8 bg-blue-600/20 border border-blue-600/40 text-blue-300 hover:bg-blue-600/30 hover:text-blue-100 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
            >
              {isFetchingNextPage ? "Загрузка..." : "Загрузить ещё"}
            </button>
          </div>
        )}

        {displayMessages.length > 0 ? (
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
                  isOwn={msg.authorId === user?.id}
                  isEditing={editingId === msg.id}
                  isPinned={pinned?.id === msg.id}
                  showPin={canManagePins}
                  onTogglePin={() => {
                    if (pinned?.id === msg.id) unpinMessage.mutate(msg.id);
                    else pinMessage.mutate(msg.id);
                  }}
                  onToggleReaction={(messageId, emoji) =>
                    toggleReaction.mutate({ messageId, emoji })
                  }
                  isUpdating={isUpdating}
                  onStartEdit={() => setEditingId(msg.id)}
                  onCancelEdit={() => setEditingId(null)}
                  onSaveEdit={async (text) => {
                    if (!text.trim()) return;
                    updateMessage(msg.id, text.trim());
                    setEditingId(null);
                  }}
                  onDelete={() => deleteMessage(msg.id)}
                  onReply={setReplyingTo}
                  onJumpToMessage={handleJumpToMessage}
                />
              </div>
            );
          })
        ) : (
          <ChatEmptyState
            title={`Команда «${team.name}»`}
            subtitle={
              team.description ||
              "Начните обсуждение с участниками команды, делитесь идеями и файлами."
            }
            memberCount={team.membersCount}
            showHints={false}
          />
        )}

        <div ref={bottomRef} />
      </div>

      <MessageInput
        onSendMessage={(data) => sendMessage(data)}
        isDisabled={!isConnected || !teamId}
        isSending={isSending}
        placeholder={
          isSending
            ? "Отправка..."
            : isConnected
              ? "Напишите сообщение команде..."
              : "Ожидание соединения..."
        }
        replyingTo={replyingTo}
        onCancelReply={() => setReplyingTo(null)}
      />
    </div>
  );
};

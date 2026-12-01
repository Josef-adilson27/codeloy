"use client";


import { ChatMessagesSkeleton } from "@/components/skeletons/ChatPageSkeleton";
import { ChatEmptyState } from "@/components/ui/chat/ChatEmptyState";

import { MessageInput } from "@/components/ui/chat/input/MessageInput";
import { MessageBubble } from "@/components/ui/chat/MessageBubble";
import { ChatMessage } from "@/components/ui/chat/types";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";
import { useClickOutside } from "@/hooks/dom/useClickOutside";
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
import {
  FiLogOut,
  FiTrash2,
  FiUserMinus,
  FiUserPlus,
  FiUsers,
} from "react-icons/fi";
import { toast } from "sonner";

import { PinnedBar } from "../ui/PinnedBar";
import { CommandMessageResponseDto } from "@/api/comand-chat_api/types";
import { useCommandChat, useDeleteCommandGroup, useLeaveCommandGroup, usePinCommandMessage, usePinnedCommandMessage, useRemoveCommandMember, useToggleCommandReaction, useUnpinCommandMessage } from "@/api/comand-chat_api/command-chat.hooks";
import { getRoleLabel } from "@/components/dashboards/admin/constants";
import { getDayKey, getRoleBadgeClass } from "@/components/ui/chat/input/utils";
import { DayDivider } from "../messages/DayDivider";
import { InviteCommandMembersModal } from "@/components/ui/chat/input/InviteCommandMembersModal";

const MAX_JUMP_PAGES = 10;

const nextFrame = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

const toChatMessage = (m: CommandMessageResponseDto): ChatMessage => ({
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

export const CommandChatContainer = () => {
  const { selectedGroupId, selectedGroup } = useProjectChatContext();
  const groupId = selectedGroupId || "";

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
  } = useCommandChat(groupId);

  const { user } = useAppUserData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [membersOpen, setMembersOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);

  const membersPopoverRef = useRef<HTMLDivElement>(null);
  useClickOutside(membersPopoverRef, membersOpen, () => setMembersOpen(false));

  const toggleReaction = useToggleCommandReaction();
  const { data: pinned } = usePinnedCommandMessage(groupId);
  const pinMessage = usePinCommandMessage(groupId);
  const unpinMessage = useUnpinCommandMessage(groupId);
  const leaveGroup = useLeaveCommandGroup();
  const removeMember = useRemoveCommandMember(groupId);
  const deleteGroup = useDeleteCommandGroup();

  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const pendingRestoreRef = useRef<{
    scrollHeight: number;
    scrollTop: number;
  } | null>(null);
  const lastGroupIdRef = useRef<string | null>(null);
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
    setMembersOpen(false);
    setInviteOpen(false);
  }, [groupId]);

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

    if (lastGroupIdRef.current !== selectedGroupId) {
      lastGroupIdRef.current = selectedGroupId ?? null;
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
  }, [displayMessages, selectedGroupId, user.id]);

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

  const isCreatorTeamlead =
    user?.role === "TEAMLEAD" && selectedGroup?.teamleadId === user?.id;

  const pinnedForBar = pinned
    ? {
        id: pinned.id,
        text: pinned.text,
        projectId: pinned.groupId,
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

      {/* Шапка группового чата */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-gray-800/60 bg-gray-900/80 backdrop-blur-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-blue-950/70 border border-blue-800/50 flex items-center justify-center text-xs font-semibold text-blue-200 shrink-0">
            {(selectedGroup?.name || "ГР").slice(0, 2).toUpperCase()}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white truncate">
                {selectedGroup?.name || "Командная группа"}
              </span>
              {selectedGroup?.project && (
                <span className="hidden sm:inline-block text-[10px] px-1.5 py-px rounded-sm border border-blue-500/30 bg-blue-500/10 text-blue-300 truncate max-w-[160px]">
                  {selectedGroup.project.name}
                </span>
              )}
            </div>
            <p className="text-[11px] text-gray-500 truncate tabular-nums">
              Участников: {selectedGroup?.membersCount ?? 0}
              {selectedGroup?.pendingInvitationsCount
                ? ` · Ожидают ответа: ${selectedGroup.pendingInvitationsCount}`
                : ""}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isCreatorTeamlead && (
            <button
              type="button"
              onClick={() => setInviteOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-blue-600/20 border border-blue-500/40 text-blue-200 hover:bg-blue-600/30 transition cursor-pointer"
            >
              <FiUserPlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Пригласить</span>
            </button>
          )}

          <div ref={membersPopoverRef} className="relative">
            <button
              type="button"
              onClick={() => setMembersOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-gray-300 hover:text-white bg-gray-800/60 hover:bg-gray-800 border border-gray-700/60 transition cursor-pointer tabular-nums"
            >
              <FiUsers className="w-3.5 h-3.5" />
              <span>{selectedGroup?.membersCount ?? 0}</span>
            </button>

            {membersOpen && selectedGroup && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl border border-gray-700/80 bg-gray-900/95 backdrop-blur-md shadow-2xl z-30 overflow-hidden">
                <div className="px-3.5 py-2.5 border-b border-gray-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Участники группы ({selectedGroup.members.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setMembersOpen(false)}
                    className="text-[11px] text-gray-400 hover:text-white"
                  >
                    Закрыть
                  </button>
                </div>

                <div className="max-h-64 overflow-y-auto custom-scroll divide-y divide-gray-800/60">
                  {selectedGroup.members.map((member) => {
                    const roleLabel = getRoleLabel(member.user.role);
                    const canKick =
                      isCreatorTeamlead && member.userId !== user.id;

                    return (
                      <div
                        key={member.id}
                        className="flex items-center justify-between gap-2 px-3 py-2"
                      >
                        <Link
                          href={`/profile/search/user/${member.userId}`}
                          className="flex items-center gap-2.5 min-w-0 flex-1 hover:opacity-90"
                        >
                          {member.user.avatar ? (
                            <Image
                              src={member.user.avatar}
                              alt={member.user.name}
                              width={28}
                              height={28}
                              unoptimized
                              className="w-7 h-7 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <div className="w-7 h-7 rounded-full bg-blue-950/70 border border-blue-800/40 flex items-center justify-center text-[10px] font-semibold text-blue-200 shrink-0">
                              {member.user.name.slice(0, 2).toUpperCase()}
                            </div>
                          )}

                          <div className="min-w-0">
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-medium text-white truncate">
                                {member.user.name}
                              </span>
                              {member.role === "TEAMLEAD" && (
                                <span className="text-[9px] px-1 py-px rounded-sm bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                  Создатель
                                </span>
                              )}
                            </div>
                            {roleLabel && (
                              <span
                                className={`inline-block text-[9px] px-1.5 py-px rounded-sm border mt-0.5 ${getRoleBadgeClass(
                                  member.user.role,
                                )}`}
                              >
                                {roleLabel}
                              </span>
                            )}
                          </div>
                        </Link>

                        {canKick && (
                          <button
                            type="button"
                            onClick={() => {
                              if (
                                confirm(
                                  `Удалить ${member.user.name} из группового чата?`,
                                )
                              ) {
                                removeMember.mutate(member.userId);
                              }
                            }}
                            title="Исключить участника"
                            className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition"
                          >
                            <FiUserMinus className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="p-2.5 border-t border-gray-800 bg-gray-950/40">
                  {isCreatorTeamlead ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          confirm(
                            `Удалить групповой чат «${selectedGroup.name}» для всех участников?`,
                          )
                        ) {
                          deleteGroup.mutate(selectedGroup.id);
                          setMembersOpen(false);
                        }
                      }}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 border border-red-500/20 transition"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                      Удалить группу
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          confirm(
                            `Покинуть групповой чат «${selectedGroup.name}»?`,
                          )
                        ) {
                          leaveGroup.mutate(selectedGroup.id);
                          setMembersOpen(false);
                        }
                      }}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs text-gray-300 hover:text-red-300 hover:bg-red-500/10 border border-gray-700/60 transition"
                    >
                      <FiLogOut className="w-3.5 h-3.5" />
                      Выйти из группы
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <PinnedBar
        message={pinnedForBar}
        isUnpinning={unpinMessage.isPending}
        onJump={handleJumpToMessage}
        onUnpin={(id) => unpinMessage.mutate(id)}
      />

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
                  isPinned={pinned?.id === msg.id}
                  showPin={isCreatorTeamlead}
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
                  onDelete={() => {
                    if (confirm("Удалить это сообщение?")) {
                      deleteMessage(msg.id);
                    }
                  }}
                  onReply={setReplyingTo}
                  onJumpToMessage={handleJumpToMessage}
                />
              </div>
            );
          })
        ) : (
          <ChatEmptyState
            title={`Группа «${selectedGroup?.name || "Команда"}»`}
            subtitle={
              selectedGroup?.description ||
              "Обсуждайте задачи и делитесь файлами внутри приглашённой команды."
            }
            memberCount={selectedGroup?.membersCount ?? 0}
            showHints={false}
          />
        )}
        <div ref={bottomRef} />
      </div>

      <MessageInput
        onSendMessage={(data) => sendMessage(data)}
        isDisabled={!isConnected || !groupId}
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

      {selectedGroup && (
        <InviteCommandMembersModal
          groupId={selectedGroup.id}
          groupName={selectedGroup.name}
          isOpen={inviteOpen}
          onClose={() => setInviteOpen(false)}
        />
      )}
    </div>
  );
};

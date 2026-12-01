/* eslint-disable @typescript-eslint/no-explicit-any */
import { createReconnectingEventSource } from "@/components/project_chat/utils/createReconnectingEventSource";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import {
  CommandMessageResponseDto,
  CreateCommandGroupPayload,
  InviteCommandMembersPayload,
  SendCommandMessagePayload,
} from "./types";
import { commandChatKeys, notificationKeys } from "../react-query-keys";
import { commandChat } from "./command_chat_api";



export const useCommandChatGroups = () => {
  return useQuery({
    queryKey: commandChatKeys.groups(),
    queryFn: () => commandChat.getMyGroups(),
    staleTime: 60 * 1000,
  });
};

export const useCommandChatInvitations = () => {
  return useQuery({
    queryKey: commandChatKeys.invitations(),
    queryFn: () => commandChat.getPendingInvitations(),
    staleTime: 30 * 1000,
    refetchInterval: 45 * 1000,
  });
};

export const useSearchCommandUsers = (
  query: string,
  groupId?: string,
  enabled = true,
) => {
  return useQuery({
    queryKey: commandChatKeys.usersSearch(query, groupId),
    queryFn: () => commandChat.searchUsersForInvite(query, groupId),
    enabled,
    staleTime: 20 * 1000,
  });
};

export const useCreateCommandGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCommandGroupPayload) =>
      commandChat.createGroup(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commandChatKeys.groups() });
      toast.success("Командный чат создан");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось создать групповой чат");
    },
  });
};

export const useInviteCommandMembers = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation<{ invitedCount: number }, Error, InviteCommandMembersPayload>({
    mutationFn: (payload: InviteCommandMembersPayload) =>
      commandChat.inviteMembers(groupId, payload),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: commandChatKeys.groups() });
      queryClient.invalidateQueries({ queryKey: commandChatKeys.usersSearchAll() });
      if (res.invitedCount > 0) {
        toast.success(`Приглашения отправлены (${res.invitedCount})`);
      } else {
        toast.info("Выбранные пользователи уже в группе или приглашены");
      }
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось отправить приглашения");
    },
  });
};

export const useAcceptCommandInvite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) =>
      commandChat.acceptInvitation(invitationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commandChatKeys.groups() });
      queryClient.invalidateQueries({
        queryKey: commandChatKeys.invitations(),
      });
      queryClient.invalidateQueries({ queryKey: notificationKeys.all() });
      toast.success("Вы присоединились к групповому чату");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось принять приглашение");
    },
  });
};

export const useRejectCommandInvite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) =>
      commandChat.rejectInvitation(invitationId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: commandChatKeys.invitations(),
      });
      queryClient.invalidateQueries({ queryKey: notificationKeys.all() });
      toast.info("Приглашение отклонено, тимлид уведомлён");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось отклонить приглашение");
    },
  });
};

export const useLeaveCommandGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (groupId: string) => commandChat.leaveGroup(groupId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commandChatKeys.groups() });
      toast.success("Вы покинули групповой чат");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось выйти из группы");
    },
  });
};

export const useRemoveCommandMember = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (memberUserId: string) =>
      commandChat.removeMember(groupId, memberUserId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commandChatKeys.groups() });
      queryClient.invalidateQueries({ queryKey: commandChatKeys.usersSearchAll() });
      toast.success("Участник удалён из группы");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить участника");
    },
  });
};

export const useDeleteCommandGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (groupId: string) => commandChat.deleteGroup(groupId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commandChatKeys.groups() });
      toast.success("Групповой чат удалён");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить группу");
    },
  });
};

export const useCommandChatHistory = (groupId: string, limit = 50) => {
  return useInfiniteQuery({
    queryKey: commandChatKeys.messages(groupId, limit),
    queryFn: ({ pageParam }) =>
      commandChat.chatHistory(groupId, limit, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled: !!groupId,
    staleTime: 30 * 1000,
  });
};

export const useSendCommandMessage = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<SendCommandMessagePayload, "groupId">) =>
      commandChat.sendMessage({
        groupId,
        text: data.text?.trim() || null,
        image: data.image,
        file: data.file,
        replyToId: data.replyToId,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commandChatKeys.groups() });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось отправить сообщение");
    },
  });
};

export const useUpdateCommandMessage = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ messageId, text }: { messageId: string; text: string }) =>
      commandChat.updateMessage(messageId, text),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: commandChatKeys.messages(groupId),
      });
      toast.success("Сообщение обновлено");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось обновить сообщение");
    },
  });
};

export const useDeleteCommandMessage = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => commandChat.deleteMessage(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: commandChatKeys.messages(groupId),
      });
      queryClient.invalidateQueries({
        queryKey: commandChatKeys.pinned(groupId),
      });
      toast.success("Сообщение удалено");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить сообщение");
    },
  });
};

export const useToggleCommandReaction = () => {
  return useMutation({
    mutationFn: (data: { messageId: string; emoji: string }) =>
      commandChat.toggleReaction(data),
  });
};

export const usePinnedCommandMessage = (groupId: string) => {
  return useQuery({
    queryKey: commandChatKeys.pinned(groupId),
    queryFn: () => commandChat.getPinnedMessage(groupId),
    enabled: !!groupId,
    staleTime: 60 * 1000,
  });
};

export const usePinCommandMessage = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => commandChat.pinMessage(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: commandChatKeys.pinned(groupId),
      });
      toast.success("Сообщение закреплено");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось закрепить сообщение");
    },
  });
};

export const useUnpinCommandMessage = (groupId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => commandChat.unpinMessage(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: commandChatKeys.pinned(groupId),
      });
      toast.success("Сообщение откреплено");
    },
    onError: (error: any) => {
      toast.error(error?.message || "Не удалось открепить сообщение");
    },
  });
};

export const useCommandChatStream = (groupId: string) => {
  const queryClient = useQueryClient();
  const [newMessages, setNewMessages] = useState<CommandMessageResponseDto[]>(
    [],
  );
  const [updatedMessages, setUpdatedMessages] = useState<
    Record<string, CommandMessageResponseDto>
  >({});
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const [reactionsByMessage, setReactionsByMessage] = useState<
    Record<string, { emoji: string; userIds: string[] }[]>
  >({});
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected"
  >("connecting");

  useEffect(() => {
    setNewMessages([]);
    setUpdatedMessages({});
    setDeletedIds([]);
    setReactionsByMessage({});
    if (!groupId) return;

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";

    const handleMessage = (event: MessageEvent) => {
      try {
        const payload = JSON.parse(event.data);

        if (payload.type === "new_message" && payload.message) {
          setNewMessages((prev) => {
            if (prev.some((m) => m.id === payload.message.id)) return prev;
            return [...prev, payload.message];
          });
          queryClient.invalidateQueries({
            queryKey: commandChatKeys.groups(),
          });
        }

        if (payload.type === "message_updated" && payload.message) {
          setUpdatedMessages((prev) => ({
            ...prev,
            [payload.message.id]: payload.message,
          }));
        }

        if (payload.type === "message_deleted" && payload.messageId) {
          setDeletedIds((prev) =>
            prev.includes(payload.messageId)
              ? prev
              : [...prev, payload.messageId],
          );
          setNewMessages((prev) =>
            prev.filter((m) => m.id !== payload.messageId),
          );
        }

        if (payload.type === "reaction_updated" && payload.messageId) {
          setReactionsByMessage((prev) => ({
            ...prev,
            [payload.messageId]: payload.reactions,
          }));
        }

        if (payload.type === "pin_updated") {
          queryClient.invalidateQueries({
            queryKey: commandChatKeys.pinned(groupId),
          });
        }

        if (
          payload.type === "member_joined" ||
          payload.type === "member_left" ||
          payload.type === "invitations_updated" ||
          payload.type === "group_deleted"
        ) {
          queryClient.invalidateQueries({
            queryKey: commandChatKeys.groups(),
          });
        }
      } catch (error) {
        console.error("Failed to parse command chat SSE event:", error);
      }
    };

    const disconnect = createReconnectingEventSource({
      url: `${backendUrl}/api/command_chat/stream/${groupId}`,
      withCredentials: true,
      onMessage: handleMessage,
      onStatusChange: setConnectionStatus,
    });

    return disconnect;
  }, [groupId, queryClient]);

  return {
    newMessages,
    updatedMessages,
    deletedIds,
    reactionsByMessage,
    isConnected: connectionStatus === "connected",
    connectionStatus,
  };
};

export const useCommandChat = (groupId: string) => {
  const {
    data: historyData,
    isLoading,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useCommandChatHistory(groupId, 50);

  const { user } = useAppUserData();
  const {
    newMessages,
    updatedMessages,
    deletedIds,
    reactionsByMessage,
    isConnected,
  } = useCommandChatStream(groupId);

  const sendMessage = useSendCommandMessage(groupId);
  const deleteMessage = useDeleteCommandMessage(groupId);
  const updateMessage = useUpdateCommandMessage(groupId);

  const allMessages = useMemo(() => {
    const deletedSet = new Set(deletedIds);
    const history = (historyData?.pages.flatMap((p) => p.messages) ?? []).filter(
      (m) => !deletedSet.has(m.id),
    );

    const historyIds = new Set(history.map((m) => m.id));
    const uniqueNew = newMessages.filter(
      (m) => !historyIds.has(m.id) && !deletedSet.has(m.id),
    );

    const combined = [...history, ...uniqueNew].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );

    return combined.map((msg) => {
      const updated = updatedMessages[msg.id];
      const base = updated ? { ...msg, ...updated } : msg;
      const liveReactions = reactionsByMessage[msg.id];
      if (!liveReactions) return base;

      return {
        ...base,
        reactions: liveReactions.map((r) => ({
          emoji: r.emoji,
          count: r.userIds.length,
          reactedByMe: r.userIds.includes(user?.id || ""),
        })),
      };
    });
  }, [
    historyData,
    newMessages,
    updatedMessages,
    deletedIds,
    reactionsByMessage,
    user?.id,
  ]);

  const handleSend = async (
    data: Omit<SendCommandMessagePayload, "groupId">,
  ) => {
    if (!groupId) return;
    if (!data.text && !data.image && !data.file) return;
    await sendMessage.mutateAsync(data);
  };

  return {
    messages: allMessages,
    isLoading,
    isConnected,
    sendMessage: handleSend,
    isSending: sendMessage.isPending,
    deleteMessage: (messageId: string) => deleteMessage.mutate(messageId),
    isDeleting: deleteMessage.isPending,
    updateMessage: (messageId: string, text: string) =>
      updateMessage.mutate({ messageId, text }),
    isUpdating: updateMessage.isPending,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    loadMore: fetchNextPage,
  };
};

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
import { isApiError } from "../base_api/base_api";
import { notificationKeys, teamKeys } from "../react-query-keys";

import {
  CreateTeamPayload,
  InviteTeamMembersPayload,
  SendTeamMessagePayload,
  TeamMessageDto,
  UpdateTeamPayload,
} from "./types";
import { teamsApi } from "./teams";

const getErrorMessage = (error: unknown, fallback: string) =>
  isApiError(error) || error instanceof Error
    ? error.message || fallback
    : fallback;

export const useMyTeams = () => {
  return useQuery({
    queryKey: teamKeys.list(),
    queryFn: () => teamsApi.getMyTeams(),
    staleTime: 30 * 1000,
  });
};

export const useTeamDetail = (teamId: string) => {
  return useQuery({
    queryKey: teamKeys.detail(teamId),
    queryFn: () => teamsApi.getTeamById(teamId),
    enabled: Boolean(teamId),
    staleTime: 20 * 1000,
    retry: (failureCount, error) =>
      !(
        isApiError(error) &&
        (error.status === 403 || error.status === 404)
      ) && failureCount < 1,
  });
};

export const useTeamInvitations = () => {
  return useQuery({
    queryKey: teamKeys.invitations(),
    queryFn: () => teamsApi.getPendingInvitations(),
    staleTime: 20 * 1000,
    refetchInterval: 45 * 1000,
  });
};

export const useSearchTeamUsers = (
  query: string,
  teamId?: string,
  enabled = true,
) => {
  return useQuery({
    queryKey: teamKeys.usersSearch(query, teamId),
    queryFn: () => teamsApi.searchUsersForInvite(query, teamId),
    enabled,
    staleTime: 15 * 1000,
  });
};

export const useCreateTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTeamPayload) => teamsApi.createTeam(payload),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.setQueryData(teamKeys.detail(created.id), created);
      toast.success(`Команда «${created.name}» создана`);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось создать команду"));
    },
  });
};

export const useUpdateTeam = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateTeamPayload) =>
      teamsApi.updateTeam(teamId, payload),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.setQueryData(teamKeys.detail(teamId), updated);
      toast.success("Данные команды обновлены");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось обновить команду"));
    },
  });
};

export const useDeleteTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (teamId: string) => teamsApi.deleteTeam(teamId),
    onSuccess: (_, teamId) => {
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.removeQueries({ queryKey: teamKeys.detail(teamId) });
      toast.success("Команда удалена");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось удалить команду"));
    },
  });
};

export const useInviteTeamMembers = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation<
    { invitedCount: number; skippedCount: number },
    Error,
    InviteTeamMembersPayload
  >({
    mutationFn: (payload: InviteTeamMembersPayload) =>
      teamsApi.inviteMembers(teamId, payload),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.invalidateQueries({ queryKey: teamKeys.detail(teamId) });
      queryClient.invalidateQueries({ queryKey: teamKeys.usersSearchAll() });
      if (res.invitedCount > 0) {
        toast.success(`Приглашения отправлены (${res.invitedCount})`);
      } else {
        toast.info("Выбранные пользователи уже в команде или приглашены");
      }
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось отправить приглашение"));
    },
  });
};

export const useCancelTeamInvitation = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) =>
      teamsApi.cancelInvitation(teamId, invitationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.detail(teamId) });
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.invalidateQueries({ queryKey: teamKeys.usersSearchAll() });
      toast.success("Приглашение отозвано");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось отозвать приглашение"));
    },
  });
};

export const useAcceptTeamInvite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) => teamsApi.acceptInvitation(invitationId),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.invalidateQueries({ queryKey: teamKeys.invitations() });
      queryClient.invalidateQueries({ queryKey: teamKeys.detail(res.teamId) });
      queryClient.invalidateQueries({ queryKey: notificationKeys.all() });
      toast.success("Вы присоединились к команде");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось принять приглашение"));
    },
  });
};

export const useRejectTeamInvite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) => teamsApi.rejectInvitation(invitationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.invitations() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.all() });
      toast.info("Приглашение отклонено");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось отклонить приглашение"));
    },
  });
};

export const useLeaveTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ teamId, reason }: { teamId: string; reason: string }) =>
      teamsApi.leaveTeam(teamId, reason),
    onSuccess: (_, { teamId }) => {
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.removeQueries({ queryKey: teamKeys.detail(teamId) });
      queryClient.invalidateQueries({ queryKey: notificationKeys.all() });
      toast.success("Вы покинули команду");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось выйти из команды"));
    },
  });
};

export const useRemoveTeamMember = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      memberUserId,
      reason,
    }: {
      memberUserId: string;
      reason: string;
    }) => teamsApi.removeMember(teamId, memberUserId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.invalidateQueries({ queryKey: teamKeys.detail(teamId) });
      queryClient.invalidateQueries({ queryKey: teamKeys.usersSearchAll() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.all() });
      toast.success("Участник удалён из команды");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось удалить участника"));
    },
  });
};

export const useTeamChatHistory = (teamId: string, limit = 50) => {
  return useInfiniteQuery({
    queryKey: teamKeys.messages(teamId, limit),
    queryFn: ({ pageParam }) => teamsApi.chatHistory(teamId, limit, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled: Boolean(teamId),
    staleTime: 20 * 1000,
  });
};

export const useSendTeamMessage = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<SendTeamMessagePayload, "teamId">) =>
      teamsApi.sendMessage({
        teamId,
        text: data.text?.trim() || null,
        image: data.image,
        file: data.file,
        replyToId: data.replyToId,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.list() });
      queryClient.invalidateQueries({ queryKey: teamKeys.detail(teamId) });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось отправить сообщение"));
    },
  });
};

export const useUpdateTeamMessage = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ messageId, text }: { messageId: string; text: string }) =>
      teamsApi.updateMessage(messageId, text),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.messages(teamId) });
      toast.success("Сообщение обновлено");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось обновить сообщение"));
    },
  });
};

export const useDeleteTeamMessage = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => teamsApi.deleteMessage(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.messages(teamId) });
      queryClient.invalidateQueries({ queryKey: teamKeys.pinned(teamId) });
      queryClient.invalidateQueries({ queryKey: teamKeys.detail(teamId) });
      toast.success("Сообщение удалено");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось удалить сообщение"));
    },
  });
};

export const useToggleTeamReaction = () => {
  return useMutation({
    mutationFn: (data: { messageId: string; emoji: string }) =>
      teamsApi.toggleReaction(data),
  });
};

export const usePinnedTeamMessage = (teamId: string) => {
  return useQuery({
    queryKey: teamKeys.pinned(teamId),
    queryFn: () => teamsApi.getPinnedMessage(teamId),
    enabled: Boolean(teamId),
    staleTime: 60 * 1000,
  });
};

export const usePinTeamMessage = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => teamsApi.pinMessage(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.pinned(teamId) });
      toast.success("Сообщение закреплено");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось закрепить сообщение"));
    },
  });
};

export const useUnpinTeamMessage = (teamId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => teamsApi.unpinMessage(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: teamKeys.pinned(teamId) });
      toast.success("Сообщение откреплено");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Не удалось открепить сообщение"));
    },
  });
};

interface TeamSsePayload {
  type?: string;
  message?: TeamMessageDto;
  messageId?: string;
  reactions?: { emoji: string; userIds: string[] }[];
}

export const useTeamChatStream = (teamId: string) => {
  const queryClient = useQueryClient();
  const [newMessages, setNewMessages] = useState<TeamMessageDto[]>([]);
  const [updatedMessages, setUpdatedMessages] = useState<
    Record<string, TeamMessageDto>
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
    if (!teamId) return;

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";

    const handleMessage = (event: MessageEvent) => {
      try {
        const payload = JSON.parse(event.data) as TeamSsePayload;

        if (payload.type === "new_message" && payload.message) {
          const incoming = payload.message;
          setNewMessages((prev) => {
            if (prev.some((m) => m.id === incoming.id)) return prev;
            return [...prev, incoming];
          });
          queryClient.invalidateQueries({ queryKey: teamKeys.list() });
          queryClient.invalidateQueries({ queryKey: teamKeys.detail(teamId) });
        }

        if (payload.type === "message_updated" && payload.message) {
          const updated = payload.message;
          setUpdatedMessages((prev) => ({
            ...prev,
            [updated.id]: updated,
          }));
        }

        if (payload.type === "message_deleted" && payload.messageId) {
          const msgId = payload.messageId;
          setDeletedIds((prev) =>
            prev.includes(msgId) ? prev : [...prev, msgId],
          );
          setNewMessages((prev) => prev.filter((m) => m.id !== msgId));
        }

        if (
          payload.type === "reaction_updated" &&
          payload.messageId &&
          payload.reactions
        ) {
          const msgId = payload.messageId;
          const nextReactions = payload.reactions;
          setReactionsByMessage((prev) => ({
            ...prev,
            [msgId]: nextReactions,
          }));
        }

        if (payload.type === "pin_updated") {
          queryClient.invalidateQueries({ queryKey: teamKeys.pinned(teamId) });
        }

        if (
          payload.type === "member_joined" ||
          payload.type === "member_left" ||
          payload.type === "invitations_updated" ||
          payload.type === "team_updated" ||
          payload.type === "team_deleted"
        ) {
          queryClient.invalidateQueries({ queryKey: teamKeys.list() });
          queryClient.invalidateQueries({ queryKey: teamKeys.detail(teamId) });
          queryClient.invalidateQueries({ queryKey: teamKeys.usersSearchAll() });
        }
      } catch {
        // Ignore non-JSON heartbeat / malformed payload
      }
    };

    const disconnect = createReconnectingEventSource({
      url: `${backendUrl}/api/teams/stream/${teamId}`,
      withCredentials: true,
      onMessage: handleMessage,
      onStatusChange: setConnectionStatus,
    });

    return disconnect;
  }, [teamId, queryClient]);

  return {
    newMessages,
    updatedMessages,
    deletedIds,
    reactionsByMessage,
    isConnected: connectionStatus === "connected",
    connectionStatus,
  };
};

export const useTeamChat = (teamId: string) => {
  const {
    data: historyData,
    isLoading,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useTeamChatHistory(teamId, 50);

  const { user } = useAppUserData();
  const {
    newMessages,
    updatedMessages,
    deletedIds,
    reactionsByMessage,
    isConnected,
  } = useTeamChatStream(teamId);

  const sendMessage = useSendTeamMessage(teamId);
  const deleteMessage = useDeleteTeamMessage(teamId);
  const updateMessage = useUpdateTeamMessage(teamId);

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
    data: Omit<SendTeamMessagePayload, "teamId">,
  ) => {
    if (!teamId) return;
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

/* eslint-disable @typescript-eslint/no-explicit-any */
// hooks/useProjectChat.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
  useInfiniteQuery,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { MessageHistoryDto, MessageResponseDto, SendMessageDto } from "./types";
import { projectChat } from "./project_chat";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { createReconnectingEventSource } from "@/components/project_chat/utils/createReconnectingEventSource";
import { projectChatKeys } from "../react-query-keys";


// ============================================
// 1. Получить проекты с чатами
// ============================================
export const useProjectsWithChats = () => {
  return useQuery({
    queryKey: projectChatKeys.projects(),
    queryFn: () => projectChat.getProjectsWithChats(),
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 1000,
  });
};
// ============================================
// 2. Получить историю сообщений
// ============================================
export const useChatHistory = (projectId: string, limit = 50) => {
  return useInfiniteQuery({
    queryKey: projectChatKeys.messages(projectId, limit),
    queryFn: ({ pageParam }) =>
      projectChat.chatHistory(projectId, limit, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled: !!projectId,
    staleTime: 30 * 1000,
  });
};

export const useDeleteMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => projectChat.deleteMessage(messageId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectChatKeys.pinned(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: projectChatKeys.messages(projectId),
      });
      toast.success("Сообщение обновлено");
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить сообщение");
    },
  });
};
// ============================================
// 3. Отправить сообщение
// ============================================
export const useSendMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendMessageDto) =>
      projectChat.sendMessage({
        text: data.text?.trim() || "",
        image: data.image,
        file: data.file,
        projectId,
        replyToId: data.replyToId,
      }),

    onSuccess: (newMessage: MessageResponseDto) => {
      queryClient.setQueryData<MessageHistoryDto>(
        projectChatKeys.messages(projectId),
        (old) => {
          if (!old) return { messages: [newMessage] };
          return { ...old, messages: [...old.messages, newMessage] };
        },
      );
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось отправить сообщение");
    },
  });
};

// ============================================
// 5. Обновить сообщение
// ============================================
export const useUpdateMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ messageId, text }: { messageId: string; text: string }) =>
      projectChat.updateMessage(messageId, text),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projectChatKeys.messages(projectId),
      });
      toast.success("Сообщение обновлено");
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось обновить сообщение");
    },
  });
};

export const useToggleReaction = () => {
  return useMutation({
    mutationFn: projectChat.toggleReaction,
  });
};

export function useProjectsChatCounts() {
  return useQuery({
    queryKey: projectChatKeys.counts(),
    queryFn: () => projectChat.getProjectsChatCounts(),
    staleTime: 30_000,
    refetchInterval: 60_000, // 👈 обновлять раз в минуту
  })
}
// ============================================
// 5. ОСНОВНОЙ ХУК
// ============================================

export const useProjectChat = (projectId: string) => {
  const {
    data: historyData,
    isLoading,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useChatHistory(projectId, 3);

  const { user } = useAppUserData();
  const { newMessages, isConnected, reactionsByMessage } =
    useProjectChatStream(projectId);

  const sendMessage = useSendMessage(projectId);
  const deleteMessage = useDeleteMessage(projectId);
  const updateMessage = useUpdateMessage(projectId);

  // Разворачиваем все страницы в один список сообщений
  const allMessages = useMemo(() => {
    const history = historyData?.pages.flatMap((p) => p.messages) ?? [];

    // Дедупликация с SSE-сообщениями
    const historyIds = new Set(history.map((m) => m.id));
    const uniqueNew = newMessages.filter((m) => !historyIds.has(m.id));

    // Собираем и сортируем по времени (страницы могут прийти в разном порядке)
    const combined = [...history, ...uniqueNew].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );

    // Обновляем реакции live-данными из SSE
    return combined.map((msg) => {
      const liveUpdate = reactionsByMessage[msg.id];
      if (!liveUpdate) return msg;

      return {
        ...msg,
        reactions: liveUpdate.map((r) => ({
          emoji: r.emoji,
          count: r.userIds.length,
          reactedByMe: r.userIds.includes(user?.id || ""),
        })),
      };
    });
  }, [historyData, newMessages, reactionsByMessage, user]);

  const handleSend = async (data: SendMessageDto) => {
    if (!projectId) return;
    if (!data.text && !data.image && !data.file) return;

    try {
      await sendMessage.mutateAsync(data);
    } catch (error) {
      console.error("❌ Send error:", error);
    }
  };

  const handleDelete = (messageId: string) => {
    deleteMessage.mutate(messageId);
  };

  const handleUpdate = (messageId: string, text: string) => {
    updateMessage.mutate({ messageId, text });
  };

  return {
    messages: allMessages,
    isLoading,
    isConnected,
    sendMessage: handleSend,
    isSending: sendMessage.isPending,
    deleteMessage: handleDelete,
    isDeleting: deleteMessage.isPending,
    updateMessage: handleUpdate,
    isUpdating: updateMessage.isPending,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    loadMore: fetchNextPage,
  };
};

export const useProjectChatStream = (projectId: string) => {
  const [newMessages, setNewMessages] = useState<MessageResponseDto[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected"
  >("connecting");

  const [reactionsByMessage, setReactionsByMessage] = useState<
    Record<string, { emoji: string; userIds: string[] }[]>
  >({});

  useEffect(() => {
    if (!projectId) return;

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || '';

    const handleMessage = (event: MessageEvent) => {
      try {
        const payload = JSON.parse(event.data);
        if (payload.type === "reaction_updated") {
          setReactionsByMessage((prev) => ({
            ...prev,
            [payload.messageId]: payload.reactions,
          }));
        }

        if (payload.type === "new_message") {
          setNewMessages((prev) => [...prev, payload.message]);
        }

        if (payload.type === "message_deleted") {
          setNewMessages((prev) =>
            prev.filter((m) => m.id !== payload.messageId),
          );
        }
      } catch (error) {
        console.error("❌ Failed to parse SSE message:", error);
      }
    };

    const disconnect = createReconnectingEventSource({
      url: `${backendUrl}/api/project_chat/stream/${projectId}`,
      withCredentials: true,
      onMessage: handleMessage,
      onStatusChange: setConnectionStatus,
    });

    return disconnect;
  }, [projectId]);

  const clearNewMessages = () => {
    setNewMessages([]);
  };

  return {
    newMessages,
    reactionsByMessage,
    isConnected: connectionStatus === "connected",
    connectionStatus,
    clearNewMessages,
  };
};

// ============================================
// 1. ПОЛУЧИТЬ ЗАКРЕПЛЁННОЕ
// ============================================
export const usePinnedMessage = (projectId: string) => {
  return useQuery({
    queryKey: projectChatKeys.pinned(projectId),
    queryFn: async () => {
      return await projectChat.getPinnedMessage(projectId);
    },
    enabled: !!projectId,
    staleTime: 5 * 60_000,
  });
};

// ============================================
// 2. ЗАКРЕПИТЬ
// ============================================
export const usePinMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectChat.pinMessage,
    onSuccess: () => {
      // Обновляем закреплённое
      queryClient.invalidateQueries({
        queryKey: projectChatKeys.pinnedMessagesAll(),
      });
      toast.success("Сообщение закреплено");
    },
    onError: (error: any) =>
      toast.error(error?.message || "Не удалось закрепить сообщение"),
  });
};

// ============================================
// 3. ОТКРЕПИТЬ
// ============================================
export const useUnpinMessage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectChat.unpinMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectChatKeys.pinnedAll() });
      queryClient.invalidateQueries({ queryKey: projectChatKeys.messagesAll() });
      toast.success("Сообщение откреплено");
    },
    onError: (error: any) =>
      toast.error(error?.message || "Не удалось открепить сообщение"),
  });
};
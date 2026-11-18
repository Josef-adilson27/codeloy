/* eslint-disable @typescript-eslint/no-explicit-any */
// hooks/useDirectChat.ts
import {
  InfiniteData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { createReconnectingEventSource } from "@/components/project_chat/utils/createReconnectingEventSource";
import { directChat } from "./direct_chat";
import { DirectChatSseEvent, DirectMessageHistoryDto, DirectMessageResponseDto, SendDirectMessageDto } from "./types";



export const directChatKeys = {
  all: ["direct_chat"] as const,
  conversations: ["direct_chat", "conversations"] as const,
  messages: (peerId: string, limit?: number) =>
    limit !== undefined
      ? (["direct_chat", "messages", peerId, limit] as const)
      : (["direct_chat", "messages", peerId] as const),
  unread: ["direct_chat", "unread"] as const,
};

// ============================================
// 1. Получить список личных диалогов
// ============================================
export const useDirectConversations = () => {
  return useQuery({
    queryKey: directChatKeys.conversations,
    queryFn: () => directChat.getConversations(),
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
};

// ============================================
// 2. Получить историю личных сообщений с участником
// ============================================
export const useDirectChatHistory = (peerId: string, limit = 50) => {
  return useInfiniteQuery({
    queryKey: directChatKeys.messages(peerId, limit),
    queryFn: ({ pageParam }) =>
      directChat.chatHistory(peerId, limit, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled: !!peerId,
    staleTime: 30 * 1000,
  });
};

// ============================================
// 3. Получить счётчик непрочитанных личных сообщений
// ============================================
export const useDirectUnreadCount = () => {
  return useQuery({
    queryKey: directChatKeys.unread,
    queryFn: () => directChat.getUnreadCount(),
    staleTime: 30_000,
    refetchInterval: 60_000,
  });
};

// ============================================
// 4. Отправить личное сообщение
// ============================================
export const useSendDirectMessage = (peerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<SendDirectMessageDto, "receiverId">) =>
      directChat.sendMessage({
        receiverId: peerId,
        text: data.text?.trim() || "",
        image: data.image,
        file: data.file,
        projectId: data.projectId,
        replyToId: data.replyToId,
      }),

    onSuccess: (newMessage: DirectMessageResponseDto) => {
      queryClient.setQueriesData<InfiniteData<DirectMessageHistoryDto>>(
        { queryKey: directChatKeys.messages(peerId) },
        (old) => {
          if (!old) return old;
          const exists = old.pages.some((p) =>
            p.messages.some((m) => m.id === newMessage.id),
          );
          if (exists) return old;
          const pages = [...old.pages];
          const lastIdx = pages.length - 1;
          if (lastIdx >= 0) {
            pages[lastIdx] = {
              ...pages[lastIdx],
              messages: [...pages[lastIdx].messages, newMessage],
            };
          }
          return { ...old, pages };
        },
      );
      queryClient.invalidateQueries({
        queryKey: directChatKeys.conversations,
      });
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось отправить личное сообщение");
    },
  });
};

// ============================================
// 5. Обновить личное сообщение
// ============================================
export const useUpdateDirectMessage = (peerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ messageId, text }: { messageId: string; text: string }) =>
      directChat.updateMessage(messageId, text),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: directChatKeys.messages(peerId),
      });
      queryClient.invalidateQueries({
        queryKey: directChatKeys.conversations,
      });
      toast.success("Сообщение обновлено");
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось обновить сообщение");
    },
  });
};

// ============================================
// 6. Удалить личное сообщение
// ============================================
export const useDeleteDirectMessage = (peerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => directChat.deleteMessage(messageId),

    onSuccess: (_res, messageId) => {
      queryClient.setQueriesData<InfiniteData<DirectMessageHistoryDto>>(
        { queryKey: directChatKeys.messages(peerId) },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              messages: page.messages.filter((m) => m.id !== messageId),
            })),
          };
        },
      );
      queryClient.invalidateQueries({
        queryKey: directChatKeys.conversations,
      });
      toast.success("Сообщение удалено");
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить сообщение");
    },
  });
};

// ============================================
// 7. Отметить личные сообщения прочитанными
// ============================================
export const useMarkDirectAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (peerId: string) => directChat.markAsRead(peerId),

    onSuccess: (_res, peerId) => {
      queryClient.invalidateQueries({
        queryKey: directChatKeys.conversations,
      });
      queryClient.invalidateQueries({
        queryKey: directChatKeys.unread,
      });
      queryClient.invalidateQueries({
        queryKey: directChatKeys.messages(peerId),
      });
    },
  });
};

// ============================================
// 8. SSE-ПОТОК ЛИЧНЫХ СООБЩЕНИЙ
// ============================================
export const useDirectChatStream = (peerId?: string) => {
  const queryClient = useQueryClient();
  const { user } = useAppUserData();
  const [newMessages, setNewMessages] = useState<DirectMessageResponseDto[]>(
    [],
  );
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected"
  >("connecting");

  useEffect(() => {
    setNewMessages([]);
  }, [peerId]);

  useEffect(() => {
    if (!user?.id) return;

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";
    let tokenParam = "";
    if (typeof window !== "undefined") {
      try {
        const token = window.sessionStorage.getItem("codeloy_access_token");
        if (token) {
          tokenParam = `?token=${encodeURIComponent(token)}`;
        }
      } catch {
        // Игнорируем ограничения доступа к sessionStorage
      }
    }

    const handleMessage = (event: MessageEvent) => {
      try {
        const payload = JSON.parse(event.data) as DirectChatSseEvent;

        if (payload.type === "new_direct_message") {
          const msg = payload.message;
          const matchesPeer =
            !peerId ||
            msg.senderId === peerId ||
            msg.receiverId === peerId;

          if (matchesPeer) {
            setNewMessages((prev) =>
              prev.some((m) => m.id === msg.id) ? prev : [...prev, msg],
            );
          }

          queryClient.invalidateQueries({
            queryKey: directChatKeys.conversations,
          });
          queryClient.invalidateQueries({
            queryKey: directChatKeys.unread,
          });
        }

        if (payload.type === "direct_message_updated") {
          const updated = payload.message;
          setNewMessages((prev) =>
            prev.map((m) => (m.id === updated.id ? updated : m)),
          );
          if (peerId) {
            queryClient.invalidateQueries({
              queryKey: directChatKeys.messages(peerId),
            });
          }
        }

        if (payload.type === "direct_message_deleted") {
          setNewMessages((prev) =>
            prev.filter((m) => m.id !== payload.messageId),
          );
          if (peerId) {
            queryClient.setQueriesData<InfiniteData<DirectMessageHistoryDto>>(
              { queryKey: directChatKeys.messages(peerId) },
              (old) => {
                if (!old) return old;
                return {
                  ...old,
                  pages: old.pages.map((page) => ({
                    ...page,
                    messages: page.messages.filter(
                      (m) => m.id !== payload.messageId,
                    ),
                  })),
                };
              },
            );
          }
          queryClient.invalidateQueries({
            queryKey: directChatKeys.conversations,
          });
        }

        if (payload.type === "direct_messages_read") {
          setNewMessages((prev) =>
            prev.map((m) =>
              m.receiverId === payload.readerId
                ? { ...m, isRead: true, readAt: payload.readAt }
                : m,
            ),
          );
          if (peerId) {
            queryClient.invalidateQueries({
              queryKey: directChatKeys.messages(peerId),
            });
          }
          queryClient.invalidateQueries({
            queryKey: directChatKeys.conversations,
          });
          queryClient.invalidateQueries({
            queryKey: directChatKeys.unread,
          });
        }
      } catch (error) {
        console.error("❌ Failed to parse direct SSE message:", error);
      }
    };

    const disconnect = createReconnectingEventSource({
      url: `${backendUrl}/api/direct_chat/stream${tokenParam}`,
      withCredentials: true,
      onMessage: handleMessage,
      onStatusChange: setConnectionStatus,
    });

    return disconnect;
  }, [user?.id, peerId, queryClient]);

  const clearNewMessages = useCallback(() => {
    setNewMessages([]);
  }, []);

  return {
    newMessages,
    isConnected: connectionStatus === "connected",
    connectionStatus,
    clearNewMessages,
  };
};

// ============================================
// 9. ОСНОВНОЙ КОМПОЗИТНЫЙ ХУК ЛИЧНОГО ЧАТА
// ============================================
export const useDirectChat = (peerId: string) => {
  const {
    data: historyData,
    isLoading,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useDirectChatHistory(peerId);

  const { newMessages, isConnected, connectionStatus } =
    useDirectChatStream(peerId);

  const sendMessage = useSendDirectMessage(peerId);
  const deleteMessage = useDeleteDirectMessage(peerId);
  const updateMessage = useUpdateDirectMessage(peerId);
  const markAsReadMutation = useMarkDirectAsRead();

  const allMessages = useMemo(() => {
    const history = historyData?.pages.flatMap((p) => p.messages) ?? [];

    // Дедупликация с SSE-сообщениями
    const byId = new Map<string, DirectMessageResponseDto>();
    for (const msg of history) {
      byId.set(msg.id, msg);
    }
    for (const msg of newMessages) {
      byId.set(msg.id, msg);
    }

    return Array.from(byId.values()).sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, [historyData, newMessages]);

  const handleSend = async (
    data: Omit<SendDirectMessageDto, "receiverId">,
  ) => {
    if (!peerId) return;
    if (!data.text && !data.image && !data.file) return;

    try {
      await sendMessage.mutateAsync(data);
    } catch (error) {
      console.error("❌ Direct send error:", error);
    }
  };

  const handleDelete = (messageId: string) => {
    deleteMessage.mutate(messageId);
  };

  const handleUpdate = (messageId: string, text: string) => {
    updateMessage.mutate({ messageId, text });
  };

  const handleMarkAsRead = useCallback(() => {
    if (!peerId) return;
    markAsReadMutation.mutate(peerId);
  }, [peerId, markAsReadMutation]);

  return {
    messages: allMessages,
    isLoading,
    isConnected,
    connectionStatus,
    sendMessage: handleSend,
    isSending: sendMessage.isPending,
    deleteMessage: handleDelete,
    isDeleting: deleteMessage.isPending,
    updateMessage: handleUpdate,
    isUpdating: updateMessage.isPending,
    markAsRead: handleMarkAsRead,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    loadMore: fetchNextPage,
  };
};

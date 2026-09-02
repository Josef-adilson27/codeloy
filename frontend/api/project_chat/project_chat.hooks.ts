/* eslint-disable @typescript-eslint/no-explicit-any */
// hooks/useProjectChat.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { MessageHistoryDto, MessageResponseDto } from "./types";
import { projectChat } from "./project_chat";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { useEffect, useMemo, useRef, useState } from "react";

// Ключи для кеша
type ChatKeys = {
  all: readonly ["chat"];
  messages: (projectId: string) => readonly ["chat", "messages", string];
  projects: readonly ["chat", "projects"];
};

export const chatKeys: ChatKeys = {
  all: ["chat"] as const,
  messages: (projectId: string) =>
    [...chatKeys.all, "messages", projectId] as const,
  projects: ["chat", "projects"] as const,
};

// ============================================
// 1. Получить проекты с чатами
// ============================================
export const useProjectsWithChats = () => {
  return useQuery({
    queryKey: chatKeys.projects,
    queryFn: () => projectChat.getProjectsWithChats(),
    staleTime: 5 * 60 * 1000,
  });
};

// ============================================
// 2. Получить историю сообщений
// ============================================
export const useChatHistory = (projectId: string, limit = 50) => {
  return useQuery({
    queryKey: chatKeys.messages(projectId),
    queryFn: () => projectChat.getMessages(projectId, limit),
    enabled: !!projectId,
    staleTime: 30 * 1000,
  });
};

// ============================================
// 3. Отправить сообщение
// ============================================
export const useSendMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) =>
      projectChat.sendMessage({ content: content.trim(), projectId }),

    onSuccess: (newMessage) => {
      queryClient.setQueryData<MessageHistoryDto>(
        chatKeys.messages(projectId),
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
// 4. Удалить сообщение
// ============================================
export const useDeleteMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => projectChat.deleteMessage(messageId),

    onSuccess: (_, messageId) => {
      queryClient.setQueryData<MessageHistoryDto>(
        chatKeys.messages(projectId),
        (old) => {
          if (!old) return { messages: [] };
          return {
            ...old,
            messages: old.messages.filter((m) => m.id !== messageId),
          };
        },
      );
      toast.success("Сообщение удалено");
    },

    onError: (error: any) => {
      toast.error(error?.message || "Не удалось удалить сообщение");
    },
  });
};

// ============================================
// 5. ОСНОВНОЙ ХУК: объединяет историю + SSE
// ============================================

export const useProjectChat = (projectId: string) => {
  const { user } = useCurrentProfileUser();
  const { clearNewMessages } = useProjectChatStream(projectId);
  const queryClient = useQueryClient();

  // История
  const { data: historyData, isLoading, refetch } = useChatHistory(projectId);

  // SSE (новые сообщения)
  const { newMessages, isConnected, addOptimisticMessage } =
    useProjectChatStream(projectId);

  // Отправка
  const sendMessage = useSendMessage(projectId);

  // Все сообщения (история + новые)
  const allMessages = useMemo(() => {
    const history = historyData?.messages || [];
    const historyIds = new Set(history.map((m) => m.id));
    const uniqueNew = newMessages.filter((m) => !historyIds.has(m.id));
    return [...history, ...uniqueNew];
  }, [historyData, newMessages]);

  // Оптимистичное сообщение
  const sendOptimistic = (content: string) => {
    if (!user) return;

    const optimistic: MessageResponseDto = {
      id: `optimistic-${Date.now()}`,
      content: content.trim(),
      projectId,
      authorId: user.id,
      author: {
        id: user.id,
        name: user.name,
        avatar: user.avatar || null,
        role: user.role,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addOptimisticMessage(optimistic);
  };

  // Отправка с оптимистичным UI
  const handleSend = async (content: string) => {
    if (!content.trim() || !projectId) return;

    sendOptimistic(content);
    clearNewMessages();
    try {
      await sendMessage.mutateAsync(content);
    } catch (error) {
      // TODO: откатить оптимистичное сообщение
      console.error("❌ Send error:", error);
    }
  };

  // Перезагрузка при смене проекта
  useEffect(() => {
    if (projectId) refetch();
  }, [projectId, refetch]);

  return {
    messages: allMessages,
    isLoading,
    isConnected,
    sendMessage: handleSend,
    isSending: sendMessage.isPending,
    refetch,
    history: historyData?.messages || [],
    newMessages,
  };
};

export const useProjectChatStream = (projectId: string) => {
  const [newMessages, setNewMessages] = useState<MessageResponseDto[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (!projectId) return;

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    const eventSource = new EventSource(
      `${backendUrl}/api/project_chat/stream/${projectId}`,
      { withCredentials: true },
    );

    eventSourceRef.current = eventSource;

    eventSource.onopen = () => {
      setIsConnected(true);
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data.type === "new_message") {
          setNewMessages((prev) => {
            const realMessage = data.message;

            // ✅ Ищем оптимистичное сообщение от этого же пользователя
            // с таким же content (заменяем по content)
            const hasOptimistic = prev.some(
              (m) =>
                m.id.startsWith("optimistic") &&
                m.content === realMessage.content &&
                m.authorId === realMessage.authorId,
            );

            if (hasOptimistic) {
              // ✅ Заменяем оптимистичное на реальное
              return prev.map((m) =>
                m.id.startsWith("optimistic") &&
                m.content === realMessage.content &&
                m.authorId === realMessage.authorId
                  ? realMessage
                  : m,
              );
            }

            // ✅ Если оптимистичного нет — просто добавляем
            return [...prev, realMessage];
          });
        }

        if (data.type === "message_deleted") {
          setNewMessages((prev) => prev.filter((m) => m.id !== data.messageId));
        }
      } catch (error) {
        console.error("❌ Failed to parse SSE message:", error);
      }
    };

    eventSource.onerror = () => {
      setIsConnected(false);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [projectId]);

  const addOptimisticMessage = (message: MessageResponseDto) => {
    setNewMessages((prev) => {
      const current = Array.isArray(prev) ? prev : [];
      const exists = current.some((m) => m.id === message.id);
      return exists ? current : [...current, message];
    });
  };

  const clearNewMessages = () => {
    setNewMessages([]);
  };

  return {
    newMessages,
    isConnected,
    addOptimisticMessage,
    clearNewMessages,
  };
};

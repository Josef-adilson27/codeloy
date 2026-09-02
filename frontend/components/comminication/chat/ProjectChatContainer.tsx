// components/chat/ProjectChatWindow.tsx
"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

import { MessageInput } from "./MessageInput";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { useProjectChat } from "@/api/project_chat/project_chat.hooks";
import { formatDate } from "@/helpers/helpers";
import { useProjectChatContext } from "@/contexts/ProjectChatContext";

export const ProjectChatContainer = () => {
  const { selectedProjectId } = useProjectChatContext();

  const { user } = useCurrentProfileUser();
  const { messages, isLoading, isConnected, sendMessage, isSending } =
    useProjectChat(selectedProjectId || "");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
    <div className="flex-1 flex flex-col h-[calc(100vh-100px)]">
      {/* Хедер */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700/30 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-white">Чат проекта</span>
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              isConnected
                ? "bg-green-500/20 text-green-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {isConnected ? "🟢 Онлайн" : "🔴 Офлайн"}
          </span>
        </div>
      </div>

      {/* Сообщения */}
      <div className="flex-1 overflow-y-auto custom-scroll px-4 py-3 space-y-2 overflow-auto">
        {messages.length === 0 ? (
          <p className="text-sm text-gray-500 text-center mt-4">
            Сообщений пока нет
          </p>
        ) : (
          messages.map((msg) => {
            const isOwn = msg.authorId === user.id;
            const isOptimistic = msg.id.startsWith("optimistic");

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2 ${isOwn ? "flex-row-reverse" : ""}`}
              >
                <Image
                  width={32}
                  height={32}
                  unoptimized
                  src={msg.author.avatar || "/default-avatar.png"}
                  alt={msg.author.name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
                <div
                  className={`max-w-[75%] rounded-lg px-3 py-2 text-sm ${
                    isOwn
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700/50 text-gray-200"
                  } ${isOptimistic ? "opacity-60" : ""}`}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-medium text-xs">
                      {isOwn ? "Вы" : msg.author.name}
                    </span>
                    {isOptimistic && (
                      <span className="text-[10px] text-yellow-400">
                        ⏳ Отправка...
                      </span>
                    )}
                  </div>
                  <p className="break-words">{msg.content}</p>
                  <span className="text-[10px] text-gray-400">
                    {formatDate(new Date(msg.createdAt))}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Инпут */}
      <div className="p-3 border-t border-gray-700/30 flex-shrink-0">
        <MessageInput
          onSendMessage={sendMessage}
          isDisabled={isSending}
          placeholder="Напишите сообщение..."
        />
      </div>
    </div>
  );
};

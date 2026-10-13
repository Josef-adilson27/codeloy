"use client";
import React, { useState, useRef, useEffect } from "react";
import { MdOutlineArrowForwardIos, MdClose, MdReply } from "react-icons/md";
import { FiSend } from "react-icons/fi";

import { useTaskBoard } from "@/contexts/TaskBoardContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { TaskProjectComment } from "@/api/task_chat/types";
import {
  useCreateComment,
  useTaskCommentsById,
} from "@/api/task_chat/task_chat.hooks";

// Форматирование даты
const formatDate = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const TaskSideMessageMenu = () => {
  const { isTaskMenuOpen, setIsTaskMenuOpen, taskId } = useTaskBoard();
  const { user } = useAppUserData();

  console.log(taskId);

  const [inputValue, setInputValue] = useState("");
  const [replyingTo, setReplyingTo] = useState<{
    commentId: string;
    userName: string;
  } | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Получение данных с сервера
  const { data: comments = [], isLoading } = useTaskCommentsById(taskId ?? "");
  const createCommentMutation = useCreateComment();

  // Закрытие по клику снаружи
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isTaskMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsTaskMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isTaskMenuOpen, setIsTaskMenuOpen]);

  const handleSendMessage = () => {
    if (!inputValue.trim() || !taskId) return;


    createCommentMutation.mutate(
      {
        taskId,
        text: inputValue.trim(),
        parentId: replyingTo?.commentId,
      },
      {
        onSuccess: () => {
          setInputValue("");
          setReplyingTo(null);
        },
      },
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleReplyClick = (commentId: string, userName: string) => {
    setReplyingTo({ commentId, userName });
    textareaRef.current?.focus();
  };

  // Рекурсивный компонент элемента комментария
  const CommentItem: React.FC<{
    comment: TaskProjectComment;
    depth?: number;
  }> = ({ comment, depth = 0 }) => {
    const isOwn = comment.authorId === user?.id;

    return (
      <div
        className={`flex flex-col ${depth > 0 ? "ml-4 pl-2 border-l border-gray-700/60" : ""}`}
      >
        <div className={`flex flex-col ${isOwn ? "items-end" : "items-start"}`}>
          <span className="text-[11px] text-gray-400 mb-0.5 px-1 flex items-center gap-1">
            {isOwn ? "Вы" : comment.user.name}
            {comment.replyTo && (
              <span className="text-gray-500 font-normal">
                ответ для{" "}
                <span className="text-blue-400">
                  @{comment.replyTo.userName}
                </span>
              </span>
            )}
          </span>

          <div className="group relative max-w-[85%] flex items-center gap-1">
            {/* Кнопка "Ответить" для чужих или всех сообщений */}
            <button
              onClick={() => handleReplyClick(comment.id, comment.user.name)}
              className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-white transition-opacity"
              title="Ответить"
            >
              <MdReply className="w-4 h-4" />
            </button>

            <div
              className={`rounded-lg px-3 py-2 text-sm break-words ${
                isOwn
                  ? "bg-blue-600 text-white rounded-br-sm"
                  : "bg-gray-800 text-gray-100 rounded-bl-sm"
              }`}
            >
              {comment.text}
            </div>
          </div>

          <span className="text-[10px] text-gray-500 mt-1 px-1">
            {formatDate(comment.createdAt)}
          </span>
        </div>

        {/* Дочерние ответы */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2 space-y-2">
            {comment.replies.map((reply) => (
              <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={menuRef}
      className={`
        fixed right-0 top-0
        h-full w-full sm:w-[420px] lg:w-[40%]
        bg-gray-900 border-l border-gray-800 rounded-none p-0 flex flex-col
        shadow-2xl z-40
        transition-all duration-300 ease-in-out
        ${
          isTaskMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0 pointer-events-none"
        }
      `}
    >
      <div className="flex flex-col h-full">
        {/* Заголовок */}
        <div className="relative text-center py-3 border-b border-gray-800">
          <small className="text-gray-400">
            Только для обсуждения и объяснения конкретной задачи.
          </small>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Кнопка сворачивания */}
          <div
            onClick={() => setIsTaskMenuOpen(false)}
            className="h-full pl-3 pr-1 flex items-center cursor-pointer group hover:bg-gray-800/40"
            title="Свернуть"
          >
            <MdOutlineArrowForwardIos className="w-5 h-5 text-gray-400 transition-all duration-200 group-hover:scale-125 group-hover:text-white" />
          </div>

          {/* Список сообщений */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {isLoading && (
              <p className="text-sm text-gray-500 text-center mt-4">
                Загрузка сообщений...
              </p>
            )}

            {!isLoading && comments.length === 0 && (
              <p className="text-sm text-gray-500 text-center mt-4">
                Пока нет сообщений
              </p>
            )}

            {comments.map((msg) => (
              <CommentItem key={msg.id} comment={msg} />
            ))}
          </div>
        </div>

        {/* Форма отправки */}
        <div className="border-t border-gray-800 p-3 flex flex-col gap-2 bg-gray-900">
          {/* Плашка ответа */}
          {replyingTo && (
            <div className="flex items-center justify-between bg-gray-800 px-3 py-1.5 rounded text-xs text-gray-300">
              <span>
                Ответ для{" "}
                <strong className="text-blue-400">
                  @{replyingTo.userName}
                </strong>
              </span>
              <button
                onClick={() => setReplyingTo(null)}
                className="text-gray-400 hover:text-white"
              >
                <MdClose className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex items-end gap-2">
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || createCommentMutation.isPending}
              className="shrink-0 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 disabled:text-gray-600 text-white rounded-md p-2 transition-colors"
            >
              <FiSend className="w-4 h-4" />
            </button>
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Напишите комментарий..."
              rows={1}
              className="flex-1 resize-none bg-gray-800 text-sm text-gray-100 placeholder-gray-500 rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskSideMessageMenu;

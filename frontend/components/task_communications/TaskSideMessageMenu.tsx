"use client";
import { useTaskBoard } from "@/contexts/TaskBoardContext";
import { useEffect, useRef, useState } from "react";
import { FiSend } from "react-icons/fi";
import { MdOutlineArrowForwardIos } from "react-icons/md";

const mockMessages: Message[] = [
  {
    id: "1",
    text: "Привет! Глянул задачу, вроде всё понятно, начинаю разбираться.",
    authorId: "user-2",
    authorName: "Игорь Петров",
    createdAt: new Date("2026-08-17T09:12:00"),
  },
  {
    id: "2",
    text: "Окей, если что-то будет неясно по требованиям — пиши сюда, отвечу быстро.",
    authorId: "current-user",
    authorName: "Вы",
    createdAt: new Date("2026-08-17T09:15:00"),
  },
  {
    id: "3",
    text: "Есть вопрос по дизайну: кнопка отправки должна быть disabled, пока поле пустое?",
    authorId: "user-2",
    authorName: "Игорь Петров",
    createdAt: new Date("2026-08-17T09:20:00"),
  },
  {
    id: "4",
    text: "Да, именно так и задумано в макете",
    authorId: "current-user",
    authorName: "Вы",
    createdAt: new Date("2026-08-17T09:21:00"),
  },
  {
    id: "5",
    text: "Понял, сделаю. Заодно поправлю скролл списка сообщений, он немного дёргается при добавлении нового.",
    authorId: "user-2",
    authorName: "Игорь Петров",
    createdAt: new Date("2026-08-17T09:23:00"),
  },
  {
    id: "6",
    text: "Отлично, спасибо! Как будет готово — кинь PR, гляну.",
    authorId: "current-user",
    authorName: "Вы",
    createdAt: new Date("2026-08-17T09:25:00"),
  },
  {
    id: "7",
    text: "Кстати, дедлайн по этой задаче в пятницу, успеваем?",
    authorId: "user-3",
    authorName: "Мария Соколова",
    createdAt: new Date("2026-08-17T10:02:00"),
  },
  {
    id: "8",
    text: "Да, должны успеть, основная часть уже готова",
    authorId: "current-user",
    authorName: "Вы",
    createdAt: new Date("2026-08-17T10:05:00"),
  },
];

type Message = {
  id: string;
  text: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
};

const CURRENT_USER_ID = "current-user";

const TaskSideMessageMenu = () => {
  const { isTaskMenuOpen, setIsTaskMenuOpen } = useTaskBoard();
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputValue, setInputValue] = useState("");

  // Ref для отслеживания кликов вне меню
  const menuRef = useRef<HTMLDivElement>(null);

  // Обработчик кликов вне меню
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

    // Добавляем слушатель
    document.addEventListener("mousedown", handleClickOutside);

    // Очистка
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isTaskMenuOpen, setIsTaskMenuOpen]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    setMessages(messages);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      <div
        ref={menuRef}
        className={`
          fixed right-0 top-0
          h-full w-full sm:w-[420px] lg:w-[40%]
          card-primary rounded-none p-0 flex flex-col
          shadow-2xl lg:shadow-none
          z-40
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
          <div className="relative text-center py-3 border-b ">
            <small className="text-gray-400">
              Только для обсуждения и объяснения конкретной задачи.
            </small>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Кнопка сворачивания */}
            <div
              onClick={() => setIsTaskMenuOpen(false)}
              className="h-full pl-3 pr-1 flex items-center cursor-pointer group"
              title="Свернуть"
            >
              <MdOutlineArrowForwardIos className="w-5 h-5 text-gray-400 transition-all duration-200 group-hover:scale-125 group-hover:text-white" />
            </div>

            {/* Сообщения */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.length === 0 && (
                <p className="text-sm text-gray-500 text-center mt-4">
                  Пока нет сообщений
                </p>
              )}

              {messages.map((msg) => {
                const isOwn = msg.authorId === CURRENT_USER_ID;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isOwn ? "items-end" : "items-start"}`}
                  >
                    <span className="text-[11px] text-gray-400 mb-1 px-1">
                      {isOwn ? "Вы" : msg.authorName}
                    </span>
                    <div
                      className={`max-w-[80%] rounded-lg px-3 py-2 text-sm break-words ${
                        isOwn
                          ? "bg-blue-600 text-white rounded-br-sm"
                          : "bg-gray-700 text-gray-100 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-gray-500 mt-1 px-1">
                      {msg.createdAt.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Инпут для нового сообщения */}
          <div className="border-t border-gray-700 p-3 flex items-end gap-2">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Напишите комментарий задаче..."
              rows={1}
              className="flex-1 resize-none bg-gray-900 text-sm text-gray-100 placeholder-gray-500 rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              className="shrink-0 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-md p-2 transition-colors"
            >
              <FiSend className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskSideMessageMenu;

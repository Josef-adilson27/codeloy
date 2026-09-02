// components/modals/QuestionsModal.tsx
"use client";

import { FiMail, FiSend, FiX } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ModalPropsMap, useModal } from "@/contexts/ModalContext";

type Props = ModalPropsMap["pauseProject"] & { onClose: () => void };

export const QuestionsModal = ({ onClose }: Props) => {
  const handleEmailClick = () => {
    window.location.href =
      "mailto:support@teamup.dev?subject=Вопрос по платформе";
  };

  const handleTelegramClick = () => {
    window.open("https://t.me/teamup_support", "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="card-modal max-w-md w-full mx-4 shadow-2xl animate-fade-zoom">
        {/* Заголовок с кнопкой закрытия */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              Есть вопросы или предложения?
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              Напишите нам — мы всегда на связи
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition p-1 flex-shrink-0"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Контакты */}
        <div className="space-y-3 mt-2">
          {/* Email */}
          <button
            onClick={handleEmailClick}
            className="w-full flex items-center gap-3 p-3 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-blue-500/50 transition group"
          >
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition">
              <FiMail className="w-5 h-5" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-white font-medium text-sm">Email</p>
              <p className="text-gray-400 text-xs">support@teamup.dev</p>
            </div>
            <span className="text-xs text-blue-400 opacity-0 group-hover:opacity-100 transition">
              Написать →
            </span>
          </button>

          {/* Telegram */}
          <button
            onClick={handleTelegramClick}
            className="w-full flex items-center gap-3 p-3 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-blue-500/50 transition group"
          >
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition">
              <FiSend className="w-5 h-5" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-white font-medium text-sm">Telegram</p>
              <p className="text-gray-400 text-xs">@teamup_support</p>
            </div>
            <span className="text-xs text-blue-400 opacity-0 group-hover:opacity-100 transition">
              Написать →
            </span>
          </button>
        </div>

        {/* Дополнительный текст */}
        <p className="text-xs text-gray-500 text-center mt-4">
          Мы ответим вам в течение 24 часов
        </p>

        {/* Кнопка закрытия */}
        <div className="mt-4">
          <PrimaryButton
            variant="gray_800"
            className="w-full"
            onClick={onClose}
          >
            Закрыть
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

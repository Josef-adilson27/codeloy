"use client";

import { FiHelpCircle, FiMail, FiSend } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ModalPropsMap } from "@/contexts/ModalContext";
import ModalWrapper from "./ModalWrapper";

type Props = ModalPropsMap["question"] & { onClose: () => void };

export const QuestionsModal = ({ onClose }: Props) => {
  return (
    <ModalWrapper
      title="Есть вопросы или предложения?"
      desc="Напишите нам — мы всегда на связи"
      icon={FiHelpCircle}
      size="sm"
      onClose={onClose}
    >
      <div className="flex flex-col gap-4">
        <div className="space-y-2.5">
          <a
            href="mailto:support@teamup.dev?subject=Вопрос по платформе"
            className="w-full flex items-center gap-3 p-3.5 bg-gray-800/50 border border-gray-700/80 rounded-xl hover:border-blue-500/50 hover:bg-gray-800/80 transition group"
          >
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition shrink-0">
              <FiMail className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-white font-medium text-sm">Email</p>
              <p className="text-gray-400 text-xs truncate">
                support@teamup.dev
              </p>
            </div>
            <span className="text-xs text-blue-400 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition shrink-0">
              Написать →
            </span>
          </a>

          <a
            href="https://t.me/teamup_support"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 p-3.5 bg-gray-800/50 border border-gray-700/80 rounded-xl hover:border-blue-500/50 hover:bg-gray-800/80 transition group"
          >
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition shrink-0">
              <FiSend className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-white font-medium text-sm">Telegram</p>
              <p className="text-gray-400 text-xs truncate">@teamup_support</p>
            </div>
            <span className="text-xs text-blue-400 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition shrink-0">
              Написать →
            </span>
          </a>
        </div>

        <p className="text-xs text-gray-500 text-center">
          Мы ответим вам в течение 24 часов
        </p>

        <PrimaryButton
          type="button"
          variant="gray_800"
          fullWidth
          onClick={onClose}
        >
          Закрыть
        </PrimaryButton>
      </div>
    </ModalWrapper>
  );
};

// components/chat/ChatEmptyState.tsx
"use client";

import { FiMessageCircle, FiUsers, FiCode, FiSend } from "react-icons/fi";

interface ChatEmptyStateProps {
  projectName?: string;
  memberCount?: number;
  onSendFirstMessage?: () => void;
}

export const ChatEmptyState = ({
  projectName,
  memberCount = 0,
}: ChatEmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-12 text-center ">
      {/* ============================================
          ИКОНКА
          ============================================ */}
      <div className="relative mb-6">
        {/* Свечение */}
        <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />

        {/* Кружок с иконкой */}
        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
          <FiMessageCircle className="w-10 h-10 text-blue-400" />
        </div>

        {/* Маленькие иконки вокруг */}
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
          <FiUsers className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="absolute -bottom-2 -left-2 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
          <FiCode className="w-4 h-4 text-purple-400" />
        </div>
      </div>

      {/* ============================================
          ЗАГОЛОВОК
          ============================================ */}
      <h3 className="text-lg font-semibold text-white mb-2">
        {projectName ? `Чат проекта «${projectName}»` : "Чат проекта"}
      </h3>

      {/* ============================================
          ПОДЗАГОЛОВОК
          ============================================ */}
      <p className="text-sm text-gray-400 max-w-md mb-6">
        Здесь вы можете обсуждать задачи, делиться идеями и помогать друг другу.
        {memberCount > 0 && (
          <>
            {" "}
            <span className="text-gray-300 font-medium">
              {memberCount}{" "}
              {memberCount === 1
                ? "участник"
                : memberCount < 5
                  ? "участника"
                  : "участников"}
            </span>{" "}
            уже в команде.
          </>
        )}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl w-full mb-8">
        <HintCard
          icon={<FiMessageCircle className="w-4 h-4" />}
          title="Задайте вопрос"
          description="Не стесняйтесь — здесь все учатся"
          color="blue"
        />
        <HintCard
          icon={<FiUsers className="w-4 h-4" />}
          title="Познакомьтесь"
          description="Расскажите о себе и своём опыте"
          color="emerald"
        />
        <HintCard
          icon={<FiCode className="w-4 h-4" />}
          title="Поделитесь кодом"
          description="Получите обратную связь от команды"
          color="purple"
        />
      </div>
    </div>
  );
};

const HintCard = ({
  icon,
  title,
  description,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: "blue" | "emerald" | "purple";
}) => {
  const colorClasses = {
    blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    purple: "bg-purple-500/10 border-purple-500/20 text-purple-400",
  };

  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-lg p-3 text-left">
      <div
        className={`w-8 h-8 rounded-lg ${colorClasses[color]} flex items-center justify-center mb-2`}
      >
        {icon}
      </div>
      <p className="text-xs font-medium text-gray-200 mb-0.5">{title}</p>
      <p className="text-[11px] text-gray-500">{description}</p>
    </div>
  );
};

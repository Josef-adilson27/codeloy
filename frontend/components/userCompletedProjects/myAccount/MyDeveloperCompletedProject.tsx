import { DeveloperProjectsDetails } from "@/api/auth/types";
import { useState } from "react";
import {
  FiChevronDown,
  FiChevronUp,
  FiGithub,
  FiUsers,
  FiCalendar,
  FiAward,
  FiTrendingUp,
  FiMessageSquare,
  FiStar,
} from "react-icons/fi";

// --- вспомогательные утилиты ---
const formatDate = (date: Date | string | null | undefined) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const statusLabel = (
  status: DeveloperProjectsDetails["developer_UserStatus"],
) => {
  switch (status) {
    case "ACTIVE":
      return {
        text: "Активен",
        cls: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      };
    case "KICKED_OUT":
      return {
        text: "Исключён",
        cls: "text-red-400 bg-red-500/10 border-red-500/20",
      };
    case "LEFT":
      return {
        text: "Покинул",
        cls: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      };
    case "COMPLETED":
      return {
        text: "Завершён",
        cls: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      };
  }
};

// --- подкомпонент: одна метрика ---
const Metric = ({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number | string;
  suffix?: string;
}) => (
  <div className="bg-gray-800/40 border border-gray-700/40 rounded-lg px-3 py-2">
    <p className="text-[10px] uppercase tracking-wide text-gray-500">{label}</p>
    <p className="text-sm font-semibold text-gray-100 mt-0.5">
      {value}
      {suffix && <span className="text-gray-500 text-xs ml-0.5">{suffix}</span>}
    </p>
  </div>
);

// --- подкомпонент: оценка ---
const ScoreBar = ({ label, value }: { label: string; value: number }) => {
  const percent = Math.max(0, Math.min(100, (value / 10) * 100));
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-gray-400">{label}</span>
        <span className="text-xs font-semibold text-gray-200">{value}/10</span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export const MyDeveloperCompletedProject = ({
  developerProjectsDetails: developerProjectsDetails,
}: {
  developerProjectsDetails: DeveloperProjectsDetails;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const status = statusLabel(developerProjectsDetails.developer_UserStatus);

  // Средний балл по всем оценкам
  const scores = [
    developerProjectsDetails.developer_Technical,
    developerProjectsDetails.developer_Motivation,
    developerProjectsDetails.developer_Learning,
    developerProjectsDetails.developer_Independence,
    developerProjectsDetails.developer_Responsibility,
    developerProjectsDetails.developer_Teamwork,
    developerProjectsDetails.developer_CodeQualityScore,
    developerProjectsDetails.developer_ProblemSolving,
    developerProjectsDetails.developer_Communication,
  ];
  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;

  return (
    <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl overflow-hidden transition-all hover:border-gray-600/60">
      <div className="border-t border-gray-700/40 p-5 space-y-6">
        {/* 1. Метрики разработчика */}
        <section>
          <h4 className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            <FiTrendingUp className="w-3.5 h-3.5" />
            Метрики
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <Metric
              label="PR всего"
              value={developerProjectsDetails.developer_TotalPR}
            />
            <Metric
              label="Задач назначено"
              value={developerProjectsDetails.developer_TasksAssigned}
            />
            <Metric
              label="Задач выполнено"
              value={developerProjectsDetails.developer_TasksCompleted}
            />
            <Metric
              label="Просрочено"
              value={developerProjectsDetails.developer_TasksOverdue}
            />
            <Metric
              label="% выполнения"
              value={developerProjectsDetails.developer_TaskCompletionPercentage.toFixed(
                1,
              )}
              suffix="%"
            />
            <Metric
              label="Коммитов"
              value={developerProjectsDetails.developer_CommitsCount}
            />
            <Metric
              label="Комментариев"
              value={developerProjectsDetails.developer_CommentsCount}
            />
          </div>

          {developerProjectsDetails.developer_Accomplishments.length > 0 && (
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-1.5">Достижения:</p>
              <ul className="list-disc list-inside space-y-1 text-xs text-gray-400 marker:text-gray-600">
                {developerProjectsDetails.developer_Accomplishments.map(
                  (a, i) => (
                    <li key={i}>{a}</li>
                  ),
                )}
              </ul>
            </div>
          )}
        </section>

        {/* 2. Оценки тимлида */}
        <section>
          <h4 className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            <FiAward className="w-3.5 h-3.5" />
            Оценки тимлида
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
            <ScoreBar
              label="Технические навыки"
              value={developerProjectsDetails.developer_Technical}
            />
            <ScoreBar
              label="Мотивация"
              value={developerProjectsDetails.developer_Motivation}
            />
            <ScoreBar
              label="Обучаемость"
              value={developerProjectsDetails.developer_Learning}
            />
            <ScoreBar
              label="Самостоятельность"
              value={developerProjectsDetails.developer_Independence}
            />
            <ScoreBar
              label="Ответственность"
              value={developerProjectsDetails.developer_Responsibility}
            />
            <ScoreBar
              label="Командная работа"
              value={developerProjectsDetails.developer_Teamwork}
            />
            <ScoreBar
              label="Качество кода"
              value={developerProjectsDetails.developer_CodeQualityScore}
            />
            <ScoreBar
              label="Решение задач"
              value={developerProjectsDetails.developer_ProblemSolving}
            />
            <ScoreBar
              label="Коммуникация"
              value={developerProjectsDetails.developer_Communication}
            />
          </div>

          {developerProjectsDetails.developer_TeamleadReview && (
            <div className="mt-4 bg-gray-800/40 border border-gray-700/40 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Отзыв тимлида:</p>
              <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                {developerProjectsDetails.developer_TeamleadReview}
              </p>
            </div>
          )}
        </section>

        {/* 3. Самооценка */}
        {(developerProjectsDetails.developer_SelfReview ||
          developerProjectsDetails.developer_MyContribution) && (
          <section>
            <h4 className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              <FiMessageSquare className="w-3.5 h-3.5" />
              Самооценка
            </h4>
            <div className="space-y-3">
              {developerProjectsDetails.developer_SelfReview && (
                <div className="bg-gray-800/40 border border-gray-700/40 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Ретроспектива:</p>
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {developerProjectsDetails.developer_SelfReview}
                  </p>
                </div>
              )}
              {developerProjectsDetails.developer_MyContribution && (
                <div className="bg-gray-800/40 border border-gray-700/40 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Мой вклад:</p>
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {developerProjectsDetails.developer_MyContribution}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 4. Отзывы от команды */}
        {developerProjectsDetails.developer_TeamReviews.length > 0 && (
          <section>
            <h4 className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              <FiUsers className="w-3.5 h-3.5" />
              Отзывы команды (
              {developerProjectsDetails.developer_TeamReviews.length})
            </h4>
            <div className="space-y-2">
              {developerProjectsDetails.developer_TeamReviews.map(
                (review, i) => (
                  <div
                    key={i}
                    className="bg-gray-800/40 border border-gray-700/40 rounded-lg p-3 text-sm text-gray-300 leading-relaxed"
                  >
                    {review}
                  </div>
                ),
              )}
            </div>
          </section>
        )}

        {/* 5. Причина ухода/исключения */}
        {developerProjectsDetails.developer_UserStatus === "KICKED_OUT" &&
          developerProjectsDetails.developer_UserKickOutReason && (
            <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-3">
              <p className="text-xs text-red-400 mb-1">Причина исключения:</p>
              <p className="text-sm text-red-300/90">
                {developerProjectsDetails.developer_UserKickOutReason}
              </p>
            </div>
          )}

        {developerProjectsDetails.developer_UserStatus === "LEFT" &&
          developerProjectsDetails.developer_UserLeftOutReason && (
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3">
              <p className="text-xs text-amber-400 mb-1">Причина ухода:</p>
              <p className="text-sm text-amber-300/90">
                {developerProjectsDetails.developer_UserLeftOutReason}
              </p>
            </div>
          )}

        {developerProjectsDetails.developer_PausedReason && (
          <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-3">
            <p className="text-xs text-yellow-400 mb-1">Причина паузы:</p>
            <p className="text-sm text-yellow-300/90">
              {developerProjectsDetails.developer_PausedReason}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

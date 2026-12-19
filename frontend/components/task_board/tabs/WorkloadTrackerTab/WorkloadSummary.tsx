import {
  FiCheckCircle,
  FiClock,
  FiUsers,
  FiAlertCircle,
  FiUser,
} from "react-icons/fi";

import type { WorkloadSummaryData } from "./types";

interface WorkloadSummaryProps {
  summary: WorkloadSummaryData;
}

export const WorkloadSummary = ({ summary }: WorkloadSummaryProps) => {
  const cards = [
    {
      label: "Выполнено",
      value: summary.completed,
      icon: <FiCheckCircle className="w-3.5 h-3.5 text-emerald-400" />,
      valueClass: "text-emerald-400",
    },
    {
      label: "В работе",
      value: summary.inProgress,
      icon: <FiClock className="w-3.5 h-3.5 text-amber-400" />,
      valueClass: "text-amber-400",
    },
    {
      label: "На ревью",
      value: summary.review,
      icon: <FiUsers className="w-3.5 h-3.5 text-purple-400" />,
      valueClass: "text-purple-400",
    },
    {
      label: "Просрочено",
      value: summary.overdue,
      icon: <FiAlertCircle className="w-3.5 h-3.5 text-rose-400" />,
      valueClass: "text-rose-400",
    },
    {
      label: "Без исполнителя",
      value: summary.unassigned,
      icon: <FiUser className="w-3.5 h-3.5 text-sky-400" />,
      valueClass: "text-sky-400",
      className: "col-span-2 md:col-span-1",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-xl border border-gray-800/70 bg-gray-900/50 p-3.5 ${card.className ?? ""}`}
        >
          <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
            {card.icon}
            {card.label}
          </div>

          <div
            className={`text-xl font-bold tabular-nums ${card.valueClass}`}
          >
            {card.value}
          </div>
        </div>
      ))}
    </div>
  );
};
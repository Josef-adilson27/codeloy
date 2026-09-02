import { TaskStatus } from "@/types/project";
import { FaArchive, FaCheckCircle, FaPlayCircle } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";
import { FiAlertCircle, FiGitPullRequest } from "react-icons/fi";
import { LuListTodo } from "react-icons/lu";


export const statusConfig: Record<
  TaskStatus,
  {
    label: string;
    icon: React.ReactNode;
    color: string;
    bgColor: string;
    borderColor: string;
  }
> = {
  // 🗄️ Бэклог — задачи, которые только предстоит оценить и запланировать
  backlog: {
    label: "Бэклог",
    icon: <FaArchive className="w-4 h-4" />,
    color: "text-gray-400",
    bgColor: "bg-gray-500/10",
    borderColor: "border-gray-500/20",
  },

  // 📋 К выполнению — задачи, готовые к работе
  todo: {
    label: "К выполнению",
    icon: <LuListTodo className="w-4 h-4" />,
    color: "text-gray-400",
    bgColor: "bg-gray-500/10",
    borderColor: "border-gray-500/20",
  },

  // ⏳ В работе — задачи, над которыми сейчас работают
  in_progress: {
    label: "В работе",
    icon: <FaPlayCircle className="w-4 h-4" />,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },

  // 🔍 На ревью — задачи, ожидающие проверки
  review: {
    label: "На ревью",
    icon: <FiGitPullRequest className="w-4 h-4" />,
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
  },

  // ✅ Завершено — выполненные задачи
  completed: {
    label: "Завершено",
    icon: <FaCheckCircle className="w-4 h-4" />,
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
  },

  // ⚠️ Просроченные — задачи, у которых дедлайн истёк, а статус не completed
  overdue: {
    label: "Просрочено",
    icon: <FiAlertCircle className="w-4 h-4" />,
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20",
  },

  // 📦 Отложенные — задачи, перенесённые на потом
  deferred: {
    label: "Отложено",
    icon: <FaClock className="w-4 h-4" />,
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
  },
};

// Конфигурация приоритетов
export const priorityConfig = {
  low: {
    label: "Низкий",
    color: "text-gray-400",
    bgColor: "bg-gray-500/10",
  },
  medium: {
    label: "Средний",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  high: {
    label: "Высокий",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
  urgent: {
    label: "Критический",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
  },
};

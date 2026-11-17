
import { TaskStatus } from "@/api/taskboard/types";
import { FaArchive, FaCheckCircle, FaPlayCircle } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";
import { FiAlertCircle, FiGitPullRequest } from "react-icons/fi";
import { LuListTodo } from "react-icons/lu";



export const statusConfig: Record<
  TaskStatus,
  {
    label: string;
    color: string;
    bg: string;
    border: string;
    dot: string;
  }
> = {
  BACKLOG: {
    label: "Бэклог",
    color: "text-gray-300",
    bg: "bg-gray-500/10",
    border: "border-gray-500/30",
    dot: "bg-gray-400",
  },
  TODO: {
    label: "К выполнению",
    color: "text-blue-300",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    dot: "bg-blue-400",
  },
  IN_PROGRESS: {
    label: "В работе",
    color: "text-amber-300",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    dot: "bg-amber-400",
  },
  REVIEW: {
    label: "Ревью",
    color: "text-purple-300",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    dot: "bg-purple-400",
  },
  COMPLETED: {
    label: "Завершено",
    color: "text-emerald-300",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  OVERDUE: {
    label: "Просрочено",
    color: "text-red-300",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    dot: "bg-red-400",
  },
  DEFERRED: {
    label: "Отложено",
    color: "text-orange-300",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    dot: "bg-orange-400",
  },
};

// Конфигурация приоритетов
export const priorityConfig = {
  LOW: {
    label: "Низкий",
    color: "text-gray-400",
    bgColor: "bg-gray-500/10",
  },
  MEDIUM: {
    label: "Средний",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  HIGH: {
    label: "Высокий",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
  URGENT: {
    label: "Критический",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
  },
};

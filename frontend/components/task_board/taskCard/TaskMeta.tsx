import {
  FiAlertTriangle,
  FiCalendar,
  FiClock,
  FiLink,
  FiMessageSquare,
  FiPaperclip,
} from "react-icons/fi";
import { dueToneClass } from "./constants";
import { formatDueDate } from "./utils";
import { Task } from "@/api/taskboard/types";

interface TaskMetaProps {
  task: Task;
}

export const TaskMeta = ({ task }: TaskMetaProps) => {
  const due = formatDueDate(task.dueDate, task.isOverdue);


  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px]">
      {/* Дедлайн */}
      {due && (
        <span
          className={`
            flex items-center gap-1 px-2 py-0.5 rounded-md border
            ${dueToneClass[due.tone]}
          `}
          title={task.dueDate ?? undefined}
        >
          {task.isOverdue ? (
            <FiAlertTriangle className="w-3 h-3" />
          ) : (
            <FiCalendar className="w-3 h-3" />
          )}
          {due.text}
        </span>
      )}

      {/* Оценка времени */}
      {task.estimatedHours != null && (
        <span
          className="
            flex items-center gap-1 px-2 py-0.5 rounded-md
            bg-gray-800/50 border border-gray-700/40
            text-gray-400
          "
        >
          <FiClock className="w-3 h-3" />
          {task.estimatedHours} ч
        </span>
      )}

      {/* Ссылки */}
      {task.links.length > 0 && (
        <span className="flex items-center gap-1 text-gray-500">
          <FiLink className="w-3 h-3" />
          {task.links.length}
        </span>
      )}
    </div>
  );
};
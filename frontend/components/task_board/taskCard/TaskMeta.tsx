import {
  FiAlertTriangle,
  FiCalendar,
  FiClock,
  FiLink,
} from "react-icons/fi";
import { useUpdateTask } from "@/api/taskboard/taskboard.hooks";
import type { Task, TaskDifficulty } from "@/api/taskboard/types";
import { dueToneClass } from "./constants";
import { TaskDifficultySelect } from "./TaskDifficultySelect";
import { formatDueDate } from "./utils";

interface TaskMetaProps {
  task: Task;
}

export const TaskMeta = ({ task }: TaskMetaProps) => {
  const due = formatDueDate(task.dueDate, task.isOverdue);
  const updateTask = useUpdateTask(task.id, task.projectId.toString());

  const handleDifficultyChange = (difficulty: TaskDifficulty) => {
    updateTask.mutate({ difficulty });
  };

  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px]">
      {/* Сложность */}
      <TaskDifficultySelect
        value={task.difficulty ?? "MEDIUM"}
        onChange={handleDifficultyChange}
        disabled={updateTask.isPending}
      />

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
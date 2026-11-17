import { Task } from "@/api/taskboard/types";

interface TaskCardBodyProps {
  task: Task;
}

export const TaskCardBody = ({ task }: TaskCardBodyProps) => (
  <div className="flex flex-col gap-1">
    <h3 className="text-sm font-semibold text-gray-100 leading-snug line-clamp-2">
      {task.title}
    </h3>
    {task.description && (
      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
        {task.description}
      </p>
    )}
  </div>
);
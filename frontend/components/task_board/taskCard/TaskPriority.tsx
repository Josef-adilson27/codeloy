import { Task } from "@/api/taskboard/types";
import { FaFlag } from "react-icons/fa";
import { priorityConfig } from "./card.config";

interface TaskPriorityProps {
  task: Task;
}

export const TaskPriority = ({ task }: TaskPriorityProps) => {
  const priority = priorityConfig[task.priority];

  return (
    <div
      className={`
        flex items-center gap-1 px-2 py-0.5 rounded
        ${priority.bgColor}
      `}
    >
      <FaFlag className={`w-3 h-3 ${priority.color}`} />
      <span className={`text-[11px] font-medium ${priority.color}`}>
        {priority.label}
      </span>
    </div>
  );
};
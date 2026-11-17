import { Task } from "@/api/taskboard/types";
import { statusBorder } from "./constants";
import { TaskCardHeader } from "./TaskCardHeader";
import { TaskCardBody } from "./TaskCardBody";
import { TaskTechnologies } from "./TaskTechnologies";
import { TaskMeta } from "./TaskMeta";
import { TaskCardFooter } from "./TaskCardFooter";
import { useMemo } from "react";

interface TaskCardProps {
  task: Task;
  onClick?: (task: Task) => void;
  unreadCount: number;
}

export const TaskCard = ({ task, onClick,unreadCount }: TaskCardProps) => {
  return (
    <>
      <article
        onClick={() => onClick?.(task)}
        className={`
    group relative flex flex-col gap-3 p-4
    bg-gray-900/60 border rounded-xl
    hover:bg-gray-900/80
    transition cursor-pointer
    ${statusBorder[task.status] ?? "border-gray-800/60"}
    `}
      >
        <TaskCardHeader task={task} />
        <TaskCardBody task={task} />
        <TaskTechnologies task={task} />
        <TaskMeta task={task} />
        <TaskCardFooter unreadCount={unreadCount} task={task} />
      </article>
    </>
  );
};

export default TaskCard;

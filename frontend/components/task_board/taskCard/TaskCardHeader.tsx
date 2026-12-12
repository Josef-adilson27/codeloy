import { Task, TaskStatus } from "@/api/taskboard/types";
import { useUpdateTaskStatus } from "@/api/taskboard/taskboard.hooks";
import { TaskStatusSelect } from "./TaskStatusSelect";
import { TaskPriority } from "./TaskPriority";
import { getAreaLabel } from "@/constants/areas";

interface TaskCardHeaderProps {
  task: Task;
}

export const TaskCardHeader = ({ task }: TaskCardHeaderProps) => {
  const updateStatus = useUpdateTaskStatus(task.projectId.toString());

  const handleStatusChange = (newStatus: TaskStatus) => {
    updateStatus.mutate({
      taskId: task.id,
      data: { status: newStatus },
    });
  };

  return (
    <header className="flex items-center justify-between gap-2">
      <TaskStatusSelect
        value={task.status}
        onChange={handleStatusChange}
        disabled={
          updateStatus.isPending && updateStatus.variables?.taskId === task.id
        }
      />
      <div className="flex gap-2">
        <span
          className="
    inline-flex items-center justify-center text-center
    text-[12px] font-medium
    text-blue-300/80 bg-blue-500/10 border border-blue-500/20
    px-2 py-1 rounded
  "
        >
          {getAreaLabel(task.area)}
        </span>

        <TaskPriority task={task} />
        <span>Задача:{task.taskNumber}</span>
      </div>
    </header>
  );
};
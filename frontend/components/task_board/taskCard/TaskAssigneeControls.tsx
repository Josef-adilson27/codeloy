import {
  useAssignTask,
  useUnassignTask,
} from "@/api/taskboard/taskboard.hooks";
import { Task } from "@/api/taskboard/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { FiUserPlus, FiX } from "react-icons/fi";
import { toast } from "sonner";
import TaskAssignee from "../TaskAssignee";
import { TaskCardButton } from "./TaskCardButton";
import { TaskAssigneeSelect } from "./TaskAssigneeSelect";

interface TaskAssigneeControlsProps {
  task: Task;
}

export const TaskAssigneeControls = ({ task }: TaskAssigneeControlsProps) => {
  const { user, activeProject } = useAppUserData();

  const assignTask = useAssignTask(task.id, task.projectId.toString());
  const unassignTask = useUnassignTask(task.id, task.projectId.toString());

  // 👇 Текущий участник
  const currentParticipant = activeProject?.participants?.find(
    (p) => p.userId === user?.id && p.status === 'ACTIVE',
  );

  const isTeamlead = currentParticipant?.role === 'TEAMLEAD';
  const isMyTask = task.assignee?.id === user?.id;
  const canTake = !task.assignee && !!currentParticipant;
  const canUnassign = isMyTask;

  if (isTeamlead) {
    return <TaskAssigneeSelect task={task} />;
  }


  if (isMyTask) {
    const handleUnassign = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!confirm('Снять себя с этой задачи?')) return;
      unassignTask.mutate();
    };

    return (
      <div className="flex items-center gap-2">
        <TaskCardButton
          variant="blue"
          onClick={handleUnassign}
          isLoading={unassignTask.isPending}
          loadingText="Снятие..."
        >
          Снять
        </TaskCardButton>
        <TaskAssignee task={task} />
      </div>
    );
  }

  // Задача свободна — можно взять
  if (canTake) {
    const handleTake = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!currentParticipant) {
        toast.error('Вы не участник проекта');
        return;
      }
      assignTask.mutate(currentParticipant.userId, {
        onSuccess: () => toast.success('Вы взяли задачу'),
        onError: (error: Error) =>
          toast.error(error.message || 'Ошибка взятия задачи'),
      });
    };

    return (
      <TaskCardButton
        variant="blue"
        onClick={handleTake}
        isLoading={assignTask.isPending}
        loadingText="Взятие..."
      >
        Взять
      </TaskCardButton>
    );
  }

  // Задача занята другим
  if (task.assignee) {
    return <TaskAssignee task={task} />;
  }

  // Свободна, но я не участник
  return <span className="text-[11px] text-gray-500 italic">Свободна</span>;
};

import {
  useAssignTask,
  useUnassignTask,
} from "@/api/taskboard/taskboard.hooks";
import { Task } from "@/api/taskboard/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { toast } from "sonner";

import { TaskCardButton } from "./TaskCardButton";
import { TaskAssigneeSelect } from "./TaskAssigneeSelect";
import { getTaskAssignees } from "./utils";
import TaskAssignee from "./TaskAssignee";

interface TaskAssigneeControlsProps {
  task: Task;
}

export const TaskAssigneeControls = ({ task }: TaskAssigneeControlsProps) => {
  const { user, activeProject } = useAppUserData();

  const assignTask = useAssignTask(task.id, task.projectId.toString());
  const unassignTask = useUnassignTask(task.id, task.projectId.toString());

  const currentParticipant = activeProject?.participants?.find(
    (p) => p.userId === user?.id && p.status === "ACTIVE",
  );

  const assignees = getTaskAssignees(task);
  const isTeamlead = currentParticipant?.role === "TEAMLEAD";
  const isMyTask = assignees.some((a) => a.user.id === user?.id);
  const canTake = assignees.length === 0 && !!currentParticipant;

  if (isTeamlead) {
    return <TaskAssigneeSelect task={task} />;
  }

  if (isMyTask) {
    const handleUnassign = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!confirm("Снять себя с этой задачи?")) return;
      unassignTask.mutate(user?.id);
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

  // Задача полностью свободна (нет ни одного исполнителя) — можно взять
  if (canTake) {
    const handleTake = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!currentParticipant) {
        toast.error("Вы не участник проекта");
        return;
      }
      assignTask.mutate(currentParticipant.userId, {
        onSuccess: () => toast.success("Вы взяли задачу"),
        onError: (error: Error) =>
          toast.error(error.message || "Ошибка взятия задачи"),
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

  // У задачи уже есть исполнитель(и) — разработчик не может присоединиться сам
  if (assignees.length > 0) {
    return <TaskAssignee task={task} />;
  }

  return <span className="text-[11px] text-gray-500 italic">Свободна</span>;
};

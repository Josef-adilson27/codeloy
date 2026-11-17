import { Task } from "@/api/taskboard/types";
import { TaskAssigneeControls } from "./TaskAssigneeControls";
import { TaskCommentsButton } from "./TaskCommentsButton";

import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";

import { useDeleteTask } from "@/api/taskboard/taskboard.hooks";
import { TaskCardButton } from "./TaskCardButton";

interface TaskCardFooterProps {
  task: Task;
    unreadCount: number;
}

export const TaskCardFooter = ({ task,unreadCount }: TaskCardFooterProps) => {
  // ============================================
  // ХУКИ
  // ============================================
  const { user, activeProject } = useAppUserData();
  const { openModal } = useModal();

  const deleteTask = useDeleteTask(activeProject?.id ?? "");

  // ============================================
  // ОБРАБОТЧИКИ
  // ============================================
  const handleOpenEditModal = () => {
    openModal("editTask", { taskId: task.id });
  };

  const handleDeleteTask = () => {
    if (!window.confirm("Удалить эту задачу? Действие нельзя отменить."))
      return;
    deleteTask.mutate(task.id);
  };

  // ============================================
  // ПРАВА
  // ============================================
  const canEdit = task.creatorId === user.id || user.role === "TEAMLEAD";
  const canDelete = task.creatorId === user.id || user.role === "TEAMLEAD";

  return (
    <footer className="flex items-center justify-between pt-3 mt-auto border-t border-gray-800/50 gap-2 flex-wrap">
      <div className="flex items-center gap-2 flex-wrap ">
        {canEdit && (
          <TaskCardButton
            variant="blue"
            onClick={handleOpenEditModal}
            loadingText="Удаление..."
          >
            Редактировать
          </TaskCardButton>
        )}

        {canDelete && (
          <TaskCardButton
            variant="red"
            onClick={handleDeleteTask}
            isLoading={deleteTask.isPending}
            loadingText="Удаление..."
          >
            Удалить
          </TaskCardButton>
        )}

        <TaskAssigneeControls task={task} />
      </div>
      <TaskCommentsButton  unreadCount={unreadCount} task={task} />
    </footer>
  );
};

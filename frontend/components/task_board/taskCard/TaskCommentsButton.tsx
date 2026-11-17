import { useTaskUnreadCount } from "@/api/task_chat/task_chat.hooks";
import { Task } from "@/api/taskboard/types";
import { useTaskBoard } from "@/contexts/TaskBoardContext";
import { FiMessageCircle } from "react-icons/fi";

interface TaskCommentsButtonProps {
  task: Task;
  unreadCount: number;
}

export const TaskCommentsButton = ({
  task,
  unreadCount,
}: TaskCommentsButtonProps) => {
  
  const { isTaskMenuOpen, setIsTaskMenuOpen, setTaskId, taskId } =
    useTaskBoard();

  const commentsCount = task._count?.comments ?? task.commentsCount ?? 0;
  const isOpenForThisTask = isTaskMenuOpen && taskId === task.id;
  const unread = isOpenForThisTask ? 0 : (unreadCount as number);

  const handleComments = () => {
    if (taskId === task.id) {
      setIsTaskMenuOpen(false);
      setTaskId(null);
      return;
    }

    setIsTaskMenuOpen(true);
    setTaskId(task.id);
  };

  const format = (n: number) => (n > 99 ? "99+" : n);

  return (
    <button
      type="button"
      data-task-comments-toggle
      onClick={handleComments}
      className="relative group/comments"
      title={`Комментарии (${commentsCount}), непрочитанных: ${unread}`}
      aria-label={`Комментарии: ${commentsCount}, непрочитанных: ${unread}`}
      aria-expanded={isOpenForThisTask}
    >
      <FiMessageCircle className="w-8 h-8 text-blue-400 transition-transform group-hover/comments:scale-110" />

      {unread > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center px-1 text-[12px] font-bold leading-none text-white bg-gradient-to-br from-red-500 to-rose-600 rounded-full shadow-sm shadow-red-500/50 transition-transform group-hover/comments:scale-110">
          {format(unread)}
        </span>
      )}
    </button>
  );
};

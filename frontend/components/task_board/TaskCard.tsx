"use client";
import TaskAssignee from "./TaskAssignee";
import { priorityConfig, statusConfig } from "./card.config";

import {
  FiAlertTriangle,
  FiCalendar,
  FiClock,
  FiLink,
  FiMessageCircle,
  FiMessageSquare,
  FiPaperclip,
  FiUserPlus,
  FiX,
} from "react-icons/fi";
import { FaFlag } from "react-icons/fa6";
import { Task, TaskStatus } from "@/api/taskboard/types";
import {
  useAssignTask,
  useDeleteTask,
  useUnassignTask,
  useUpdateTaskStatus,
} from "@/api/taskboard/taskboard.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { toast } from "sonner";
import { TaskStatusSelect } from "./TaskStatusSelect";
import { useTaskBoard } from "@/contexts/TaskBoardContext";
import { useModal } from "@/contexts/ModalContext";

const statusBorder: Record<TaskStatus, string> = {
  BACKLOG: "border-gray-800/60 hover:border-gray-500",
  TODO: "border-gray-700/60 hover:border-blue-500/70",
  IN_PROGRESS: "border-blue-500/40 hover:border-blue-400",
  REVIEW: "border-purple-500/40 hover:border-purple-400",
  COMPLETED: "border-green-500/50 hover:border-green-400",
  OVERDUE: "border-red-500/50 hover:border-red-400",
  DEFERRED: "border-yellow-500/40 hover:border-yellow-400",
};

interface TaskCardProps {
  task: Task;
  onClick?: (task: Task) => void;
}

// Утилита: человекочитаемый дедлайн
const formatDueDate = (due: string | null, isOverdue: boolean) => {
  if (!due) return null;
  const d = new Date(due);
  const today = new Date();
  const diffDays = Math.ceil(
    (d.getTime() - today.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24),
  );

  const dateStr = d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
  });

  if (isOverdue)
    return { text: `Просрочено · ${dateStr}`, tone: "red" as const };
  if (diffDays === 0) return { text: "Сегодня", tone: "amber" as const };
  if (diffDays === 1) return { text: "Завтра", tone: "amber" as const };
  if (diffDays < 0) return { text: dateStr, tone: "red" as const };
  return { text: dateStr, tone: "gray" as const };
};

const dueToneClass = {
  red: "text-red-400 bg-red-500/10 border-red-500/30",
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  gray: "text-gray-400 bg-gray-800/50 border-gray-700/40",
};

export const TaskCard = ({ task, onClick }: TaskCardProps) => {
  const { user, activeProject } = useAppUserData();
  const { openModal } = useModal();

  const handleOpenEditModal = () => {
    openModal("editTask", {
      taskId: task.id,
    });
  };

  const status = statusConfig[task.status];
  const priority = priorityConfig[task.priority];

  const assignTask = useAssignTask(task.id, task.projectId.toString());
  const unassignTask = useUnassignTask(task.id, task.projectId.toString());
  const deleteTask = useDeleteTask(activeProject?.id ?? "");

  const handleDeleteTask = () => {
    if (!window.confirm("Удалить эту задачу? Действие нельзя отменить."))
      return;
    deleteTask.mutate(task.id);
  };

  const currentParticipant = activeProject?.participants.find(
    (p) => p.userId === user?.id && p.status === "ACTIVE",
  );

  const isTeamlead = currentParticipant?.role === "TEAMLEAD";
  const isMyTask = task.assignee?.user.id === user?.id;
  const canTake = !task.assignee && !!currentParticipant;
  const canUnassign = isMyTask || isTeamlead;

  const handleTake = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentParticipant) {
      toast.error("Вы не участник проекта");
      return;
    }
    assignTask.mutate(currentParticipant.userId);
  };

  const handleUnassign = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canUnassign) return;
    if (!confirm("Снять исполнителя с этой задачи?")) return;
    unassignTask.mutate();
  };

  const updateStatus = useUpdateTaskStatus(task.projectId.toString());

  const handleStatusChange = (newStatus: TaskStatus) => {
    updateStatus.mutate({
      taskId: task.id,
      data: { status: newStatus },
    });
  };

  const due = formatDueDate(task.dueDate, task.isOverdue);

  const { isTaskMenuOpen, setIsTaskMenuOpen, setTaskId } = useTaskBoard();

  const handleComments = () => {
    setIsTaskMenuOpen(!isTaskMenuOpen);
    setTaskId(task.id);
  };

  // Счётчики — берём из _count, если есть, иначе из плоских полей
  const commentsCount = task._count?.comments ?? task.commentsCount;
  const attachmentsCount = task._count?.taskMessages ?? task.attachmentsCount;

  return (
    <article
      onClick={() => onClick?.(task)}
      className={`
        group relative flex flex-col gap-3 p-4
        bg-gray-900/60 border border-gray-800/60 rounded-xl
        hover:border-gray-700/80 hover:bg-gray-900/80
        transition cursor-pointer
        ${statusBorder[task.status]}
      `}
    >
      {/* ============================================
          ВЕРХНЯЯ СТРОКА: тип задачи + статус
          ============================================ */}
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {/* Тип задачи */}
          <span
            className="
              text-[10px] font-medium uppercase tracking-wide
              text-gray-400 bg-gray-800/60 px-2 py-0.5 rounded
            "
          >
            {task.type}
          </span>

          {/* Область задачи */}
          <span
            className="
              text-[10px] font-medium uppercase tracking-wide
              text-blue-300/80 bg-blue-500/10 border border-blue-500/20
              px-2 py-0.5 rounded
            "
          >
            {task.area}
          </span>
        </div>

        {/* Статус */}
        <span
          className={`
            text-[10px] font-medium px-2 py-0.5 rounded-full border
            ${status.bg} ${status.color} ${status.border}
          `}
        >
          {status.label}
        </span>
        <TaskStatusSelect
          value={task.status}
          onChange={handleStatusChange}
          disabled={updateStatus.isPending}
        />
        <button
          className="
          cursor-pointer hover:bg-blue-500/30 transition-all
              text-[10px] font-medium uppercase tracking-wide
              text-blue-300/80 bg-blue-500/10 border border-blue-500/20
              px-2 py-0.5 rounded
            "
          onClick={handleOpenEditModal}
        >
          Редактировать
        </button>

        {(task.creatorId == user.id || user.role == "TEAMLEAD") && (
          <button
            className="
          cursor-pointer hover:bg-blue-500/30 transition-all
              text-[10px] font-medium uppercase tracking-wide
              text-blue-300/80 bg-blue-500/10 border border-blue-500/20
              px-2 py-0.5 rounded
            "
            onClick={handleDeleteTask}
          >
            Удалить
          </button>
        )}
        <span>Задача:{task.taskNumber}</span>
      </header>

      {/* ============================================
          ЗАГОЛОВОК + ОПИСАНИЕ
          ============================================ */}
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

      {/* ============================================
          ТЕХНОЛОГИИ
          ============================================ */}
      {task.technologies.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {task.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="
                text-[10px] px-2 py-0.5 rounded-md
                bg-blue-500/10 border border-blue-500/20
                text-blue-300
              "
            >
              {tech}
            </span>
          ))}
          {task.technologies.length > 4 && (
            <span className="text-[10px] text-gray-500 self-center">
              +{task.technologies.length - 4}
            </span>
          )}
        </div>
      )}

      {/* ============================================
          МЕТА: дедлайн, оценка, ссылки, комментарии
          ============================================ */}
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

        {/* Комментарии */}
        {commentsCount > 0 && (
          <span className="flex items-center gap-1 text-gray-500">
            <FiMessageSquare className="w-3 h-3" />
            {commentsCount}
          </span>
        )}

        {/* Вложения / сообщения */}
        {attachmentsCount > 0 && (
          <span className="flex items-center gap-1 text-gray-500">
            <FiPaperclip className="w-3 h-3" />
            {attachmentsCount}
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

      {/* ============================================
          НИЖНЯЯ ЧАСТЬ: исполнитель + приоритет
          ============================================ */}
      <footer className="flex items-center justify-between pt-3 mt-auto border-t border-gray-800/50">
        <div className="flex items-center gap-2">
          {task.assignee ? (
            <>
              <TaskAssignee task={task} />
              {canUnassign && (
                <button
                  type="button"
                  onClick={handleUnassign}
                  disabled={unassignTask.isPending}
                  className="
                    flex items-center gap-1.5 px-2 py-1 rounded-md
                    bg-red-600/10 border border-red-600/30
                    text-red-300 hover:bg-red-600/20 hover:text-red-100
                    text-[11px] font-medium transition
                    disabled:opacity-50 disabled:cursor-not-allowed
                  "
                  title="Снять исполнителя"
                >
                  {unassignTask.isPending ? (
                    <span className="w-3 h-3 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <FiX className="w-3 h-3" />
                      Снять
                    </>
                  )}
                </button>
              )}
            </>
          ) : canTake ? (
            <button
              type="button"
              onClick={handleTake}
              disabled={assignTask.isPending}
              className="
                flex items-center gap-1.5 px-2 py-1 rounded-md
                bg-blue-600/15 border border-blue-600/40
                text-blue-300 hover:bg-blue-600/25 hover:text-blue-100
                text-[11px] font-medium transition
                disabled:opacity-50 disabled:cursor-not-allowed
              "
              title="Взять задачу на себя"
            >
              {assignTask.isPending ? (
                <span className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <FiUserPlus className="w-3 h-3" />
                  Взять
                </>
              )}
            </button>
          ) : (
            <span className="text-[11px] text-gray-500 italic">Свободна</span>
          )}
          <button onClick={handleComments}>
            <FiMessageCircle className="w-7 h-7 hover:scale-110 transition-all" />
          </button>
        </div>

        {/* Приоритет */}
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
      </footer>
    </article>
  );
};

export default TaskCard;

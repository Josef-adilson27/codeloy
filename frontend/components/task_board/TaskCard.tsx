"use client";
import IsOverdue from "./IsOverdue";
import TaskAssignee from "./TaskAssignee";
import TaskHeader from "./TaskHeader";

import { useState } from "react";
import { tasksStatuses } from "./consts";
import { SelectInput } from "../ui/SelectInput";
import { priorityConfig, statusConfig } from "./card.config";
import { Task, TaskStatus } from "@/types/project";
import { FiGitPullRequest, FiMessageCircle, FiPaperclip } from "react-icons/fi";
import { FaFlag } from "react-icons/fa6";
import { useTaskBoard } from "@/contexts/TaskBoardContext";

const statusBorder: Record<TaskStatus, string> = {
  backlog: "border-gray-800/60 hover:border-gray-500",
  todo: "border-gray-700/60 hover:border-blue-500/70",
  in_progress: "border-blue-500/40 hover:border-blue-400",
  review: "border-purple-500/40 hover:border-purple-400",
  completed: "border-green-500/50 hover:border-green-400",
  overdue: "border-red-500/50 hover:border-red-400",
  deferred: "border-yellow-500/40 hover:border-yellow-400",
};

const statusGlow: Record<TaskStatus, string> = {
  backlog: "",
  todo: "",
  in_progress: "shadow-[0_0_12px_-1px_rgba(59,130,246,0.25)]",
  review: "shadow-[0_0_12px_-1px_rgba(168,85,247,0.25)]",
  completed: "shadow-[0_0_12px_-1px_rgba(34,197,94,0.25)]",
  overdue: "shadow-[0_0_12px_-1px_rgba(239,68,68,0.3)]",
  deferred: "shadow-[0_0_12px_-1px_rgba(234,179,8,0.25)]",
};

export function TaskCard({
  task,
  onClick,
  onStatusChange,
}: {
  task: Task;
  onClick?: () => void;
  onStatusChange?: (status: TaskStatus) => void;
}) {
  const status = statusConfig[task.status];
  const priority = priorityConfig[task.priority];

  const { isTaskMenuOpen, setIsTaskMenuOpen } = useTaskBoard();

  const handleOnComment = () => {
    setIsTaskMenuOpen(true);
  };

  // просрочка — по дате, но только если статус ещё не финальный/не помечен как overdue вручную
  const isOverdue =
    task.status !== "completed" &&
    task.status !== "overdue" &&
    !!task.dueDate &&
    new Date(task.dueDate) < new Date();

  // единый источник правды для цвета/визуала карточки
  const visualStatus: TaskStatus = isOverdue ? "overdue" : task.status;

  return (
    <div
      className={`group card-secondary border-0 rounded-lg p-4 space-y-3 
        border transition-all duration-200
         ${statusGlow[visualStatus]}`}
      onClick={onClick}
    >
      <TaskHeader task={task} status={status} />

      <h4 className="font-medium text-lg group-hover:text-blue-400 transition-colors">
        {task.title}
      </h4>

      {task.description && (
        <p className="text-sm text-foreground-muted line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-800/50">
        <div className="flex items-center gap-2">
          <TaskAssignee task={task} />
          <div
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded ${priority.bgColor}`}
          >
            <FaFlag className={`w-4 h-4 ${priority.color}`} />
            <span className={`text-[14px] ${priority.color}`}>
              {priority.label}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-1 text-xs text-foreground-muted">
        <div className="flex items-center gap-3 text-lg w-[90px]">
          <div className="flex items-center gap-1 " onClick={handleOnComment}>
            <FiMessageCircle className="w-6 h-6 cursor-pointer hover:scale-120 transition-all duration-200" />
            {task.commentsCount > 0 && <span>{task.commentsCount}</span>}
          </div>
        </div>

        {onStatusChange && (
          <div
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()} // не даём клику по селекту открыть карточку
          >
            <span className="text-gray-400 font-medium text-sm">Статус:</span>
            <SelectInput
              fieldName="status"
              data={tasksStatuses}
              value={{ status: task.status }}
              onChange={(newValue) =>
                onStatusChange(newValue.status as TaskStatus)
              }
            />
          </div>
        )}
      </div>

      {isOverdue && <IsOverdue isOverdue={isOverdue} task={task} />}
    </div>
  );
}
export default TaskCard;

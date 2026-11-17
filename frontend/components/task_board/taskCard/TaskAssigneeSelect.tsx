// components/tasks/TaskAssigneeSelect.tsx
"use client";

import {
  useAssignTask,
  useUnassignTask,
} from "@/api/taskboard/taskboard.hooks";
import { Task } from "@/api/taskboard/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useState, useRef, useEffect } from "react";
import { FiChevronDown, FiUser, FiX } from "react-icons/fi";
import { toast } from "sonner";

interface TaskAssigneeSelectProps {
  task: Task;
}

export const TaskAssigneeSelect = ({ task }: TaskAssigneeSelectProps) => {
  const { activeProject } = useAppUserData();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const assignTask = useAssignTask(task.id, task.projectId.toString());
  const unassignTask = useUnassignTask(task.id, task.projectId.toString());

  // 👇 Только активные участники
  const participants =
    activeProject?.participants?.filter((p) => p.status === "ACTIVE") || [];

  // 👇 Закрытие при клике вне
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAssign = (participantId: string, participantName: string) => {
    assignTask.mutate(participantId, {
      onSuccess: () => {
        toast.success(`Назначен: ${participantName}`);
        setIsOpen(false);
      },
      onError: (error: Error) => {
        toast.error(error.message || "Ошибка назначения");
      },
    });
  };

  const handleUnassign = () => {
    unassignTask.mutate(undefined, {
      onSuccess: () => {
        toast.success("Исполнитель снят");
        setIsOpen(false);
      },
    });
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        disabled={assignTask.isPending || unassignTask.isPending}
        className="
          inline-flex items-center gap-1.5
          text-[12px] font-medium
          px-2 py-1 rounded
          bg-blue-500/10 border border-blue-500/20 text-blue-300/80
          hover:bg-blue-500/20 transition
          disabled:opacity-50
        "
        title="Назначить исполнителя"
      >
        {task.assignee ? (
          <>
            <img
              src={task.assignee.user.avatar || "/default-avatar.png"}
              alt={task.assignee.user.name}
              className="w-4 h-4 rounded-full object-cover"
            />
            <span className="max-w-[100px] truncate">
              {task.assignee.user.name}
            </span>
          </>
        ) : (
          <>
            <FiUser className="w-3.5 h-3.5" />
            <span>Назначить</span>
          </>
        )}
        <FiChevronDown
          className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* ============================================
          ВЫПАДАЮЩИЙ СПИСОК
          ============================================ */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 z-50 w-64 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl overflow-hidden">
          {/* Текущий исполнитель — кнопка "Снять" */}
          {task.assignee && (
            <button
              type="button"
              onClick={handleUnassign}
              disabled={unassignTask.isPending}
              className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm text-red-400 hover:bg-red-500/10 transition border-b border-gray-700/50"
            >
              <FiX className="w-4 h-4" />
              <span>Снять исполнителя</span>
            </button>
          )}

          {/* Список участников */}
          <div className="max-h-60 overflow-y-auto">
            {participants.length === 0 ? (
              <div className="px-3 py-4 text-center text-sm text-gray-500">
                Нет активных участников
              </div>
            ) : (
              participants.map((participant) => {
                const isAssigned = task.assignee?.id === participant.userId;

                return (
                  <button
                    key={participant.id}
                    type="button"
                    onClick={() =>
                      handleAssign(participant.userId, participant.user.name)
                    }
                    disabled={isAssigned || assignTask.isPending}
                    className={`
                      w-full flex items-center gap-2 px-3 py-2 text-left text-sm
                      transition
                      ${
                        isAssigned
                          ? "bg-blue-500/10 text-blue-300 cursor-default"
                          : "text-gray-300 hover:bg-gray-800"
                      }
                    `}
                  >
                    <img
                      src={participant.user.avatar || "/default-avatar.png"}
                      alt={participant.user.name}
                      className="w-6 h-6 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-medium">
                        {participant.user.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {participant.role === "TEAMLEAD"
                          ? "Тимлид"
                          : participant.role === "MENTOR"
                            ? "Ментор"
                            : "Разработчик"}
                      </p>
                    </div>
                    {isAssigned && (
                      <span className="text-xs text-blue-400">✓</span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

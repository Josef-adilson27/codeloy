"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiUser, FiX } from "react-icons/fi";
import {
  useAssignTask,
  useUnassignTask,
} from "@/api/taskboard/taskboard.hooks";
import { Task } from "@/api/taskboard/types";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { getTaskAssignees } from "./utils";

interface TaskAssigneeSelectProps {
  task: Task;
}

export const TaskAssigneeSelect = ({ task }: TaskAssigneeSelectProps) => {
  const { activeProject } = useAppUserData();
  const [isOpen, setIsOpen] = useState(false);
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const assignTask = useAssignTask(task.id, task.projectId.toString());
  const unassignTask = useUnassignTask(task.id, task.projectId.toString());

  const participants = useMemo(
    () => activeProject?.participants?.filter((p) => p.status === "ACTIVE") || [],
    [activeProject?.participants],
  );

  const assignees = useMemo(() => getTaskAssignees(task), [task]);
  const assignedUserIds = useMemo(
    () => new Set(assignees.map((a) => a.user.id)),
    [assignees],
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const isMutating = assignTask.isPending || unassignTask.isPending;

  const handleToggleParticipant = (participantUserId: string) => {
    if (isMutating) return;
    setPendingUserId(participantUserId);

    if (assignedUserIds.has(participantUserId)) {
      unassignTask.mutate(participantUserId, {
        onSettled: () => setPendingUserId(null),
      });
    } else {
      assignTask.mutate(participantUserId, {
        onSettled: () => setPendingUserId(null),
      });
    }
  };

  const handleClearAll = () => {
    if (isMutating) return;
    setPendingUserId("ALL");
    unassignTask.mutate(undefined, {
      onSuccess: () => setIsOpen(false),
      onSettled: () => setPendingUserId(null),
    });
  };

  const tooltipText =
    assignees.length > 0
      ? `Исполнители: ${assignees.map((a) => a.user.name).join(", ")}`
      : "Назначить исполнителей";

  const visibleTriggerAvatars = assignees.slice(0, 3);
  const extraCount = assignees.length - visibleTriggerAvatars.length;

  return (
    <div
      className="relative"
      ref={dropdownRef}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        disabled={task.status === "COMPLETED"}
        className="
          inline-flex items-center gap-1.5
          text-[12px] font-medium
          px-2 py-1 rounded
          bg-blue-500/10 border border-blue-500/20 text-blue-300/90
          hover:bg-blue-500/20 transition cursor-pointer
          disabled:opacity-50 disabled:cursor-not-allowed
        "
        title={tooltipText}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {assignees.length > 0 ? (
          <>
            <span className="flex items-center -space-x-1.5">
              {visibleTriggerAvatars.map((assignee) => (
                <UserAvatar
                  key={assignee.user.id}
                  src={assignee.user.avatar ?? undefined}
                  name={assignee.user.name}
                  size={18}
                  className="w-[18px] h-[18px] ring-1 ring-gray-900"
                />
              ))}
            </span>
            {assignees.length === 1 ? (
              <span className="max-w-[100px] truncate">
                {assignees[0].user.name}
              </span>
            ) : (
              <span className="tabular-nums">
                {assignees.length} исп.
                {extraCount > 0 ? ` (+${extraCount})` : ""}
              </span>
            )}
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

      {isOpen && (
        <div
          role="listbox"
          aria-multiselectable="true"
          className="absolute bottom-full sm:bottom-auto sm:top-full left-0 mb-1 sm:mb-0 sm:mt-1 z-50 w-64 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Шапка + кнопка очистки */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-gray-700/60 bg-gray-900/95">
            <span className="text-[11px] font-medium text-gray-400">
              Исполнители:{" "}
              <span className="text-white tabular-nums">{assignees.length}</span>
            </span>
            {assignees.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                disabled={isMutating}
                className="inline-flex items-center gap-1 text-[11px] text-rose-400 hover:text-rose-300 transition cursor-pointer disabled:opacity-50"
              >
                <FiX className="w-3 h-3" />
                <span>Снять всех</span>
              </button>
            )}
          </div>

          {/* Список участников (мультивыбор без автозакрытия) */}
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {participants.length === 0 ? (
              <div className="px-3 py-4 text-center text-sm text-gray-500">
                Нет активных участников
              </div>
            ) : (
              participants.map((participant) => {
                const isAssigned = assignedUserIds.has(participant.userId);
                const isRowPending = pendingUserId === participant.userId;

                return (
                  <button
                    key={participant.id}
                    type="button"
                    role="option"
                    aria-selected={isAssigned}
                    onClick={() => handleToggleParticipant(participant.userId)}
                    disabled={isMutating}
                    className={`
                      w-full flex items-center gap-2.5 px-3 py-2 text-left text-sm
                      transition cursor-pointer disabled:opacity-60
                      ${
                        isAssigned
                          ? "bg-blue-500/15 text-blue-200 hover:bg-blue-500/20"
                          : "text-gray-300 hover:bg-gray-800"
                      }
                    `}
                  >
                    <span
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition ${
                        isAssigned
                          ? "bg-blue-500 border-blue-400 text-white"
                          : "border-gray-600 bg-gray-800/60"
                      }`}
                    >
                      {isRowPending ? (
                        <span className="w-2.5 h-2.5 border border-current border-t-transparent rounded-full animate-spin" />
                      ) : isAssigned ? (
                        <FiCheck className="w-3 h-3" />
                      ) : null}
                    </span>

                    <UserAvatar
                      src={participant.user.avatar}
                      name={participant.user.name}
                      size={24}
                      className="w-6 h-6 shrink-0"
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

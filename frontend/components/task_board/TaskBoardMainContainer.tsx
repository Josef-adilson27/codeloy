import React, { useMemo, useState } from "react";

import TaskCard from "./taskCard/TaskCard";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useModal } from "@/contexts/ModalContext";
import { FiFolder, FiPlus } from "react-icons/fi";
import { useTaskboardStream, useTasks } from "@/api/taskboard/taskboard.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { TASK_AREA_OPTIONS } from "@/api/taskboard/types";
import { useTaskUnreadCount } from "@/api/task_chat/task_chat.hooks";

import { TASK_STATUS_ORDER } from "./taskCard/constants";
import { TaskBoardSkeleton } from "@/components/skeletons/TaskBoardSkeleton";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";

export const TaskBoardMainContainer = () => {
  const { activeProject } = useAppUserData();


  
  const { data: unreadByTask = {} } = useTaskUnreadCount(
    activeProject?.id ?? "",
  );

  const { data: tasks = [], isLoading } = useTasks(activeProject?.id ?? "");

  
  useTaskboardStream(activeProject?.id ?? "");
  const { openModal } = useModal();

  const [boardArea, setBoardArea] = useState<string>("ALL");

const filteredTasks = useMemo(() => {
  const filtered = tasks.filter((task) => {
    const areaMatch =
      boardArea === 'ALL' ||
      task.area?.toLowerCase() === boardArea.toLowerCase();
    return areaMatch;
  });

  return [...filtered].sort((a, b) => {
    const orderA = TASK_STATUS_ORDER[a.status] ?? 999;
    const orderB = TASK_STATUS_ORDER[b.status] ?? 999;
    return orderA - orderB;
  });
}, [tasks, boardArea]);
  const handleOpenCreateModal = () => {
    openModal("createTask", {
      projectId: activeProject?.id ?? "",
      defaultArea: "ALL",
      taskId: undefined,
    });
  };

  // ============================================
  // ГРУППИРОВКА ПО СТАТУСАМ
  // ============================================
  const groupedTasks = useMemo(() => {
    return {
      backlog: filteredTasks.filter((t) => t.status === "BACKLOG"),
      todo: filteredTasks.filter((t) => t.status === "TODO"),
      inProgress: filteredTasks.filter((t) => t.status === "IN_PROGRESS"),
      review: filteredTasks.filter((t) => t.status === "REVIEW"),
      completed: filteredTasks.filter((t) => t.status === "COMPLETED"),
    };
  }, [filteredTasks]);

  return (
    <div className="flex flex-col border rounded-xl card-primary p-0 overflow-hidden shadow-sm">
      {/* HEADER */}
      <div className="flex justify-between items-center px-5 py-4 max-sm:flex-col gap-3 border-b border-gray-700/30">
        <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap">
          {/* Фильтр по области */}

          <div className="flex items-center gap-2">
            <FiFolder className="w-4 h-4 text-gray-400 shrink-0" />
            <div className="min-w-[160px]">
              <PrimaryComboBox
                fieldName="boardArea"
                data={TASK_AREA_OPTIONS}
                value={{ boardArea }}
                onChange={(newValue) =>
                  setBoardArea(newValue.boardArea || "ALL")
                }
              />
            </div>
          </div>
        </div>

        <PrimaryButton
          variant="primary"
          className="w-full sm:w-auto flex items-center justify-center gap-2"
          onClick={handleOpenCreateModal}
        >
          <FiPlus className="w-4 h-4" />
          <span>Создать задачу</span>
        </PrimaryButton>
      </div>

      {/* STATS */}
      <div className="flex items-center gap-4 px-5 py-2 border-b border-gray-700/30 bg-gray-800/20 text-xs">
        <span className="text-gray-400">
          Всего:{" "}
          <span className="text-white font-medium">{filteredTasks.length}</span>
        </span>
        <span className="text-gray-400">
          В работе:{" "}
          <span className="text-yellow-400 font-medium">
            {groupedTasks.inProgress.length}
          </span>
        </span>
        <span className="text-gray-400">
          Завершено:{" "}
          <span className="text-green-400 font-medium">
            {groupedTasks.completed.length}
          </span>
        </span>
      </div>

      {/* CONTENT */}
      {isLoading ? (
        <div className="p-5 max-sm:p-2">
          <TaskBoardSkeleton />
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-16 h-16 rounded-full bg-gray-800/50 flex items-center justify-center mb-4">
            <FiFolder className="w-8 h-8 text-gray-600" />
          </div>
          <p className="text-base font-medium text-gray-300 mb-1">
            {boardArea === "ALL"
              ? "Нет задач в проекте"
              : "Нет задач в этой области"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-[1fr_1fr_1fr] max-[1440px]:grid-cols-[1fr_1fr] max-[1024px]:grid-cols-[1fr] gap-4 p-5 max-sm:p-2 max-sm:gap-2 w-full overflow-y-auto">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              unreadCount={
                (unreadByTask as Record<string, number>)[task.id] ?? 0
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

import React, { useMemo, useState } from "react";
import { SelectInput } from "../ui/SelectInput";
import TaskCard from "./TaskCard";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useModal } from "@/contexts/ModalContext";
import { FiFilter, FiFolder, FiPlus } from "react-icons/fi";
import {
  useTaskboardStream,
  useTasks,
} from "@/api/taskboard/taskboard.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { TaskStatus } from "@/api/taskboard/types";


const AREA_OPTIONS = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "devops", label: "DevOps" },
  { id: "qa", label: "QA" },
  { id: "security", label: "Security" },
  { id: "mobile", label: "Mobile" },
  { id: "analytics", label: "Analytics" },
  { id: "ai", label: "AI" },
];

const STATUS_FILTER_OPTIONS = [
  { id: "", label: "Все статусы" },
  { id: "BACKLOG", label: "Бэклог" },
  { id: "TODO", label: "К выполнению" },
  { id: "IN_PROGRESS", label: "В работе" },
  { id: "REVIEW", label: "Ревью" },
  { id: "COMPLETED", label: "Завершено" },
  { id: "OVERDUE", label: "Просрочено" },
  { id: "DEFERRED", label: "Отложено" },
];

export const Taskboard = () => {
  const { activeProject } = useAppUserData();
  
  const { data: tasks = [] } = useTasks(activeProject?.id ?? "");
  useTaskboardStream(activeProject?.id ?? "");
  const { openModal } = useModal();



  const [boardArea, setBoardArea] = useState("frontend");
  const [boardStatus, setBoardStatus] = useState<TaskStatus | "">("");

  // ============================================
  // ФИЛЬТРАЦИЯ ЗАДАЧ
  // ============================================
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const areaMatch = task.area?.toLowerCase() === boardArea.toLowerCase();
      const statusMatch = !boardStatus || task.status === boardStatus;
      return areaMatch && statusMatch;
    });
  }, [tasks, boardArea, boardStatus]);

  // ============================================
  // ОТКРЫТИЕ МОДАЛКИ СОЗДАНИЯ
  // ============================================
  const handleOpenCreateModal = () => {
    openModal("createTask", {
      projectId: activeProject?.id ?? "",
      defaultArea: boardArea,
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

  // ============================================
  // РЕНДЕР
  // ============================================
  return (
    <div className="flex flex-col border rounded-xl card-primary p-0 overflow-hidden shadow-sm">
      {/* ============================================
          HEADER (фильтр + кнопка)
          ============================================ */}
      <div className="flex justify-between items-center px-5 py-4 max-sm:flex-col gap-3 border-b border-gray-700/30">
        <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap">
          {/* Фильтр по области */}
          <div className="flex items-center gap-2">
            <FiFolder className="w-4 h-4 text-gray-400 shrink-0" />
            <div className="min-w-[160px]">
              <SelectInput
                fieldName="boardArea"
                data={AREA_OPTIONS}
                value={{ boardArea }}
                onChange={(newValue) =>
                  setBoardArea(newValue.boardArea || "frontend")
                }
              />
            </div>
          </div>

          {/* 👇 Фильтр по статусу */}
          <div className="flex items-center gap-2">
            <FiFilter className="w-4 h-4 text-gray-400 shrink-0" />
            <div className="min-w-[160px]">
              <SelectInput
                fieldName="boardStatus"
                data={STATUS_FILTER_OPTIONS}
                value={{ boardStatus }}
                onChange={(newValue) =>
                  setBoardStatus((newValue.boardStatus as TaskStatus) || "")
                }
              />
            </div>
          </div>

          {/* Кнопка сброса — показывается только когда фильтр активен */}
          {boardStatus && (
            <button
              type="button"
              onClick={() => setBoardStatus("")}
              className="
                text-xs text-gray-400 hover:text-white
                px-2 py-1 rounded-md
                hover:bg-gray-800/60 transition
              "
              title="Сбросить фильтр по статусу"
            >
              Сбросить
            </button>
          )}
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

      {/* ============================================
          STATS (мини-статистика)
          ============================================ */}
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

      {/* ============================================
          CONTENT (доска или пустое состояние)
          ============================================ */}
      {filteredTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-16 h-16 rounded-full bg-gray-800/50 flex items-center justify-center mb-4">
            <FiFolder className="w-8 h-8 text-gray-600" />
          </div>
          <p className="text-base font-medium text-gray-300 mb-1">
            Нет задач в этой области
          </p>
          <p className="text-sm text-gray-500 text-center mb-4">
            Создайте первую задачу для {boardArea}
          </p>
          <PrimaryButton
            variant="primary"
            onClick={handleOpenCreateModal}
            className="flex items-center gap-2"
          >
            <FiPlus className="w-4 h-4" />
            <span>Создать задачу</span>
          </PrimaryButton>
        </div>
      ) : (
        <div className="grid grid-cols-[1fr_1fr_1fr] max-[1440px]:grid-cols-[1fr_1fr] max-[1024px]:grid-cols-[1fr] gap-4 p-5 max-sm:p-2 max-sm:gap-2 w-full overflow-y-auto">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
};

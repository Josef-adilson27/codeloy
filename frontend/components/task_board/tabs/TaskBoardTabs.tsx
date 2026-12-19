"use client";
import {
  FiBarChart2,
  FiClock,
  FiFolder,
  FiGrid,
  FiMessageSquare,
} from "react-icons/fi";
import { TaskBoardSkeleton } from "@/components/skeletons/TaskBoardSkeleton";
import TaskCard from "../taskCard/TaskCard";
import { TaskboardTabDefinition } from "./types";
import { TaskBoardFiltersBar } from "./TaskBoardFilters/TaskBoardFiltersBar";
import { TaskHistoryTab } from "./TaskHistoryTab/TaskHistoryTab";
import { WorkloadTrackerTab } from "./WorkloadTrackerTab/WorkloadTrackerTab";
import { RetrospectiveTab } from "./RetrospectiveTab/RetrospectiveTab";

export const DEFAULT_TASKBOARD_TABS: readonly TaskboardTabDefinition[] = [
  {
    id: "board",
    label: "Задачи",
    icon: FiGrid,
    badge: (ctx) => ctx.stats.total,
    render: (ctx) => (
      <>
        <TaskBoardFiltersBar
          filters={ctx.filters}
          members={ctx.members}
          totalMatched={ctx.filteredTasks.length}
          hasActiveFilters={ctx.hasActiveFilters}
          onFiltersChange={ctx.onFiltersChange}
          onResetFilters={ctx.onResetFilters}
        />

        {/* STATS */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-5 py-2.5 border-b border-gray-700/30 bg-gray-800/20 text-xs tabular-nums">
          <span className="text-gray-400">
            Всего:{" "}
            <span className="text-white font-medium">{ctx.stats.total}</span>
          </span>
          <span className="text-gray-400">
            В работе:{" "}
            <span className="text-amber-400 font-medium">
              {ctx.stats.inProgress}
            </span>
          </span>
          <span className="text-gray-400">
            На ревью:{" "}
            <span className="text-purple-400 font-medium">
              {ctx.stats.review}
            </span>
          </span>
          <span className="text-gray-400">
            Завершено:{" "}
            <span className="text-emerald-400 font-medium">
              {ctx.stats.completed}
            </span>
          </span>
          {ctx.stats.overdue > 0 && (
            <span className="text-gray-400">
              Просрочено:{" "}
              <span className="text-rose-400 font-medium">
                {ctx.stats.overdue}
              </span>
            </span>
          )}
          {ctx.stats.unassigned > 0 && (
            <span className="text-gray-400">
              Без исполнителя:{" "}
              <span className="text-sky-400 font-medium">
                {ctx.stats.unassigned}
              </span>
            </span>
          )}
        </div>

        {/* CONTENT */}
        {ctx.isLoading ? (
          <div className="p-5 max-sm:p-2">
            <TaskBoardSkeleton />
          </div>
        ) : ctx.filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-800/50 flex items-center justify-center mb-4">
              <FiFolder className="w-8 h-8 text-gray-600" />
            </div>
            <p className="text-base font-medium text-gray-300 mb-1">
              {ctx.hasActiveFilters
                ? "По выбранным фильтрам задач не найдено"
                : "Нет задач в проекте"}
            </p>
            {ctx.hasActiveFilters && (
              <button
                type="button"
                onClick={ctx.onResetFilters}
                className="mt-2 text-xs text-blue-400 hover:text-blue-300 transition cursor-pointer"
              >
                Сбросить фильтры
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-[1fr_1fr_1fr] max-[1440px]:grid-cols-[1fr_1fr] max-[1024px]:grid-cols-[1fr] gap-4 p-5 max-sm:p-2 max-sm:gap-2 w-full overflow-y-auto">
            {ctx.filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                unreadCount={ctx.unreadByTask[task.id] ?? 0}
              />
            ))}
          </div>
        )}
      </>
    ),
  },
  {
    id: "history",
    label: "История",
    icon: FiClock,
    render: (ctx) => <TaskHistoryTab projectId={ctx.projectId} variant="tab" />,
  },
  {
    id: "workload",
    label: "Трекер нагрузки",
    icon: FiBarChart2,
    badge: (ctx) =>
      ctx.stats.overdue > 0 ? `${ctx.stats.overdue}!` : undefined,
    render: (ctx) => (
      <WorkloadTrackerTab tasks={ctx.tasks} members={ctx.members} />
    ),
  },
  {
    id: "retrospective",
    label: "Ретроспектива",
    icon: FiMessageSquare,
    render: (ctx) => (
      <RetrospectiveTab
        projectId={ctx.projectId}
        currentUserId={ctx.currentUserId}
        isProjectTeamlead={ctx.isProjectTeamlead}
      />
    ),
  },
];

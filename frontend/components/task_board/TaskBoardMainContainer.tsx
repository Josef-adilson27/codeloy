"use client";

import React, { useCallback, useMemo, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { useTaskboardStream, useTasks } from "@/api/taskboard/taskboard.hooks";
import { useTaskUnreadCount } from "@/api/task_chat/task_chat.hooks";
import type { TaskDifficulty, TaskPriority } from "@/api/taskboard/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";
import { PrimaryButton } from "../ui/PrimaryButton";
import { TASK_STATUS_ORDER } from "./taskCard/constants";

import {
  INITIAL_TASKBOARD_FILTERS,
  type TaskboardFiltersState,
  type TaskboardMember,
  type TaskboardStatsSummary,
  type TaskboardTabContext,
  type TaskboardTabDefinition,
} from "./tabs/types";
import { DEFAULT_TASKBOARD_TABS } from "./tabs/TaskBoardTabs";

const PRIORITY_ORDER: Record<TaskPriority, number> = {
  URGENT: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

const DIFFICULTY_ORDER: Record<TaskDifficulty, number> = {
  EXPERT: 0,
  HIGH: 1,
  MEDIUM: 2,
  EASY: 3,
};

interface TaskBoardMainContainerProps {
  /** Дополнительные табы для расширения доски без изменения контейнера */
  extraTabs?: readonly TaskboardTabDefinition[];
  /** Полный кастомный список табов (если нужно переопределить порядок или состав) */
  tabs?: readonly TaskboardTabDefinition[];
  /** Начально активный таб */
  defaultTabId?: string;
}

export const TaskBoardMainContainer = ({
  extraTabs,
  tabs,
  defaultTabId = "board",
}: TaskBoardMainContainerProps = {}) => {
  const { activeProject, user } = useAppUserData();
  const projectId = activeProject?.id ?? "";
  const currentUserId = user?.id ?? "";

  const { data: unreadByTask = {} } = useTaskUnreadCount(projectId);
  const { data: tasks = [], isLoading } = useTasks(projectId);
  useTaskboardStream(projectId);

  const { openModal } = useModal();

  const resolvedTabs = useMemo<readonly TaskboardTabDefinition[]>(
    () => tabs ?? [...DEFAULT_TASKBOARD_TABS, ...(extraTabs ?? [])],
    [tabs, extraTabs],
  );

  const [activeTabId, setActiveTabId] = useState<string>(defaultTabId);
  const [filters, setFilters] = useState<TaskboardFiltersState>(
    INITIAL_TASKBOARD_FILTERS,
  );

  const currentTab = useMemo(
    () =>
      resolvedTabs.find((tab) => tab.id === activeTabId) ?? resolvedTabs[0],
    [resolvedTabs, activeTabId],
  );

  const members = useMemo<TaskboardMember[]>(() => {
    const map = new Map<string, TaskboardMember>();

    for (const p of activeProject?.participants ?? []) {
      if (p.status && p.status !== "ACTIVE") continue;
      const uid = p.user?.id ?? p.userId;
      if (!uid) continue;
      map.set(uid, {
        userId: uid,
        participantId: p.id,
        name: p.user?.name ?? "Участник",
        avatar: p.user?.avatar ?? null,
        role: p.role,
        status: p.status,
      });
    }

    for (const task of tasks) {
      const uid = task.assignee?.user?.id;
      if (!uid || map.has(uid)) continue;
      map.set(uid, {
        userId: uid,
        participantId: task.assignee?.id,
        name: task.assignee?.user.name ?? "Участник",
        avatar: task.assignee?.user.avatar ?? null,
      });
    }

    return Array.from(map.values()).sort((a, b) =>
      a.name.localeCompare(b.name, "ru"),
    );
  }, [activeProject?.participants, tasks]);

  const isProjectTeamlead = useMemo(() => {
    if (!activeProject || !currentUserId) return false;
    if (activeProject.teamleadId === currentUserId) return true;
    const participant = activeProject.participants?.find(
      (p) => (p.user?.id ?? p.userId) === currentUserId && p.status === "ACTIVE",
    );
    return participant?.role === "TEAMLEAD";
  }, [activeProject, currentUserId]);

  const handleFiltersChange = useCallback(
    (patch: Partial<TaskboardFiltersState>) => {
      setFilters((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const handleResetFilters = useCallback(() => {
    setFilters(INITIAL_TASKBOARD_FILTERS);
  }, []);

  const hasActiveFilters =
    Boolean(filters.search.trim()) ||
    filters.area !== "ALL" ||
    filters.status !== "ALL" ||
    filters.priority !== "ALL" ||
    filters.difficulty !== "ALL" ||
    filters.assignee !== "ALL" ||
    filters.sortBy !== "status";

  const filteredTasks = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const numericQuery = query.replace(/^#/, "");

    const filtered = tasks.filter((task) => {
      if (
        filters.area !== "ALL" &&
        task.area?.toLowerCase() !== filters.area.toLowerCase()
      ) {
        return false;
      }

      if (filters.status === "OVERDUE_ONLY") {
        const overdue =
          task.status !== "COMPLETED" &&
          (task.isOverdue || task.status === "OVERDUE");
        if (!overdue) return false;
      } else if (filters.status !== "ALL" && task.status !== filters.status) {
        return false;
      }

      if (filters.priority !== "ALL" && task.priority !== filters.priority) {
        return false;
      }

      if (
        filters.difficulty !== "ALL" &&
        (task.difficulty ?? "MEDIUM") !== filters.difficulty
      ) {
        return false;
      }

      if (filters.assignee === "MINE") {
        if (task.assignee?.user?.id !== currentUserId) return false;
      } else if (filters.assignee === "UNASSIGNED") {
        if (task.assignee?.user?.id) return false;
      } else if (filters.assignee !== "ALL") {
        if (task.assignee?.user?.id !== filters.assignee) return false;
      }

      if (query) {
        const inTitle = task.title.toLowerCase().includes(query);
        const inDesc = task.description.toLowerCase().includes(query);
        const inNumber = String(task.taskNumber) === numericQuery;
        const inAssignee =
          task.assignee?.user?.name?.toLowerCase().includes(query) ?? false;
        const inTech =
          task.technologies?.some((tech) =>
            tech.toLowerCase().includes(query),
          ) ?? false;
        if (!inTitle && !inDesc && !inNumber && !inAssignee && !inTech) {
          return false;
        }
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (filters.sortBy) {
        case "priority": {
          const pA = PRIORITY_ORDER[a.priority] ?? 99;
          const pB = PRIORITY_ORDER[b.priority] ?? 99;
          if (pA !== pB) return pA - pB;
          return (
            (TASK_STATUS_ORDER[a.status] ?? 999) -
            (TASK_STATUS_ORDER[b.status] ?? 999)
          );
        }
        case "difficulty": {
          const diffA = DIFFICULTY_ORDER[a.difficulty ?? "MEDIUM"] ?? 99;
          const diffB = DIFFICULTY_ORDER[b.difficulty ?? "MEDIUM"] ?? 99;
          if (diffA !== diffB) return diffA - diffB;
          return (
            (PRIORITY_ORDER[a.priority] ?? 99) -
            (PRIORITY_ORDER[b.priority] ?? 99)
          );
        }
        case "dueDate": {
          const dA = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
          const dB = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
          if (dA !== dB) return dA - dB;
          return (PRIORITY_ORDER[a.priority] ?? 99) - (PRIORITY_ORDER[b.priority] ?? 99);
        }
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "taskNumber":
          return b.taskNumber - a.taskNumber;
        case "status":
        default: {
          const sA = TASK_STATUS_ORDER[a.status] ?? 999;
          const sB = TASK_STATUS_ORDER[b.status] ?? 999;
          if (sA !== sB) return sA - sB;
          return (PRIORITY_ORDER[a.priority] ?? 99) - (PRIORITY_ORDER[b.priority] ?? 99);
        }
      }
    });
  }, [tasks, filters, currentUserId]);

  const stats = useMemo<TaskboardStatsSummary>(() => {
    const summary: TaskboardStatsSummary = {
      total: tasks.length,
      backlog: 0,
      todo: 0,
      inProgress: 0,
      review: 0,
      completed: 0,
      deferred: 0,
      overdue: 0,
      unassigned: 0,
    };

    for (const task of tasks) {
      if (task.status === "BACKLOG") summary.backlog += 1;
      else if (task.status === "TODO") summary.todo += 1;
      else if (task.status === "IN_PROGRESS") summary.inProgress += 1;
      else if (task.status === "REVIEW") summary.review += 1;
      else if (task.status === "COMPLETED") summary.completed += 1;
      else if (task.status === "DEFERRED") summary.deferred += 1;

      if (task.status !== "COMPLETED") {
        if (task.isOverdue || task.status === "OVERDUE") summary.overdue += 1;
        if (!task.assignee?.user?.id) summary.unassigned += 1;
      }
    }

    return summary;
  }, [tasks]);

  const handleOpenCreateModal = useCallback(() => {
    openModal("createTask", {
      projectId,
      defaultArea: filters.area === "ALL" ? "ALL" : filters.area,
      taskId: undefined,
    });
  }, [openModal, projectId, filters.area]);

  const tabContext = useMemo<TaskboardTabContext>(
    () => ({
      projectId,
      project: activeProject,
      currentUserId,
      isProjectTeamlead,
      members,
      tasks,
      filteredTasks,
      stats,
      unreadByTask: unreadByTask as Record<string, number>,
      isLoading,
      filters,
      onFiltersChange: handleFiltersChange,
      onResetFilters: handleResetFilters,
      hasActiveFilters,
      onCreateTask: handleOpenCreateModal,
    }),
    [
      projectId,
      activeProject,
      currentUserId,
      isProjectTeamlead,
      members,
      tasks,
      filteredTasks,
      stats,
      unreadByTask,
      isLoading,
      filters,
      handleFiltersChange,
      handleResetFilters,
      hasActiveFilters,
      handleOpenCreateModal,
    ],
  );

  return (
    <div className="flex flex-col border rounded-xl card-primary p-0 overflow-hidden shadow-sm">
      {/* TOP BAR: EXTENSIBLE TABS + CREATE ACTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-3 pb-0 max-sm:px-3 border-b border-gray-700/30">
        <nav
          role="tablist"
          aria-label="Разделы таскборда"
          className="flex items-center gap-1 overflow-x-auto custom-scrollbar -mb-px"
        >
          {resolvedTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab?.id === tab.id;
            const badgeValue = tab.badge?.(tabContext);

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTabId(tab.id)}
                className={`relative flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition cursor-pointer ${
                  isActive
                    ? "border-blue-500 text-white"
                    : "border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600/60"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-blue-400" : "text-gray-500"
                  }`}
                />
                <span>{tab.label}</span>
                {badgeValue !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 text-[11px] leading-none rounded-md tabular-nums ${
                      isActive
                        ? "bg-blue-500/20 text-blue-300"
                        : typeof badgeValue === "string" &&
                            badgeValue.endsWith("!")
                          ? "bg-rose-500/20 text-rose-300"
                          : "bg-gray-800 text-gray-400"
                    }`}
                  >
                    {badgeValue}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pb-2.5 sm:pb-2 shrink-0">
          <PrimaryButton
            variant="primary"
            className="w-full sm:w-auto flex items-center justify-center gap-2"
            onClick={handleOpenCreateModal}
          >
            <FiPlus className="w-4 h-4" />
            <span>Создать задачу</span>
          </PrimaryButton>
        </div>
      </div>

      {/* ACTIVE TAB PANEL */}
      <div role="tabpanel" className="min-w-0">
        {currentTab?.render(tabContext)}
      </div>
    </div>
  );
};
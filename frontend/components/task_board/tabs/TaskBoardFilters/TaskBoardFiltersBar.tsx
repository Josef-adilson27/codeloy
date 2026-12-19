"use client";

import { useMemo } from "react";
import {
  FiAlertCircle,
  FiArrowDown,
  FiCompass,
  FiFlag,
  FiLayers,
  FiSearch,
  FiUser,
  FiX,
} from "react-icons/fi";
import { TASK_AREA_OPTIONS } from "@/api/taskboard/types";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import PrimaryComboBox, {
  type Option,
} from "@/components/ui/selects/PrimaryComboBox";
import { UserAvatar } from "@/components/ui/UserAvatar";
import type {
  TaskAssigneeFilter,
  TaskboardFiltersState,
  TaskboardMember,
  TaskDifficultyFilter,
  TaskPriorityFilter,
  TaskSortBy,
  TaskStatusFilter,
} from "../types";
import { difficultyConfig, statusConfig } from "../../taskCard/card.config";

const STATUS_FILTER_OPTIONS: Option[] = [
  {
    value: "ALL",
    label: "Все статусы",
    icon: <span className="w-2 h-2 rounded-full bg-gray-400 shrink-0" />,
  },
  {
    value: "OVERDUE_ONLY",
    label: "Просроченные",
    icon: <FiAlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />,
  },
  ...(
    [
      "BACKLOG",
      "TODO",
      "IN_PROGRESS",
      "REVIEW",
      "COMPLETED",
      "DEFERRED",
    ] as const
  ).map((status) => ({
    value: status,
    label: statusConfig[status].label,
    icon: (
      <span
        className={`w-2 h-2 rounded-full shrink-0 ${statusConfig[status].dot}`}
      />
    ),
  })),
];

const PRIORITY_FILTER_OPTIONS: Option[] = [
  {
    value: "ALL",
    label: "Все приоритеты",
    icon: <FiFlag className="w-3.5 h-3.5 text-gray-400 shrink-0" />,
  },
  {
    value: "URGENT",
    label: "Критический",
    icon: <FiFlag className="w-3.5 h-3.5 text-rose-400 shrink-0" />,
  },
  {
    value: "HIGH",
    label: "Высокий",
    icon: <FiFlag className="w-3.5 h-3.5 text-orange-400 shrink-0" />,
  },
  {
    value: "MEDIUM",
    label: "Средний",
    icon: <FiFlag className="w-3.5 h-3.5 text-blue-400 shrink-0" />,
  },
  {
    value: "LOW",
    label: "Низкий",
    icon: <FiFlag className="w-3.5 h-3.5 text-gray-400 shrink-0" />,
  },
];

const DIFFICULTY_FILTER_OPTIONS: Option[] = [
  {
    value: "ALL",
    label: "Любая сложность",
    icon: <FiLayers className="w-3.5 h-3.5 text-gray-400 shrink-0" />,
  },
  ...(["EXPERT", "HIGH", "MEDIUM", "EASY"] as const).map((level) => ({
    value: level,
    label: `${difficultyConfig[level].label} (${difficultyConfig[level].points} SP)`,
    icon: (
      <span
        className={`w-2 h-2 rounded-full shrink-0 ${difficultyConfig[level].bar}`}
      />
    ),
  })),
];

const SORT_OPTIONS: Option[] = [
  { value: "status", label: "По статусу" },
  { value: "priority", label: "По приоритету" },
  { value: "difficulty", label: "По сложности" },
  { value: "dueDate", label: "По сроку" },
  { value: "newest", label: "Сначала новые" },
  { value: "taskNumber", label: "По номеру" },
];

interface TaskBoardFiltersBarProps {
  filters: TaskboardFiltersState;
  members: TaskboardMember[];
  totalMatched: number;
  hasActiveFilters: boolean;
  onFiltersChange: (patch: Partial<TaskboardFiltersState>) => void;
  onResetFilters: () => void;
}

export const TaskBoardFiltersBar = ({
  filters,
  members,
  totalMatched,
  hasActiveFilters,
  onFiltersChange,
  onResetFilters,
}: TaskBoardFiltersBarProps) => {
  const assigneeOptions = useMemo<Option[]>(() => {
    const base: Option[] = [
      {
        value: "ALL",
        label: "Все исполнители",
        icon: <FiUser className="w-3.5 h-3.5 text-gray-400 shrink-0" />,
      },
      {
        value: "MINE",
        label: "Мои задачи",
        icon: <FiUser className="w-3.5 h-3.5 text-blue-400 shrink-0" />,
      },
      {
        value: "UNASSIGNED",
        label: "Без исполнителя",
        icon: <FiUser className="w-3.5 h-3.5 text-amber-400 shrink-0" />,
      },
    ];

    const seen = new Set<string>();
    for (const member of members) {
      if (!member.userId || seen.has(member.userId)) continue;
      seen.add(member.userId);
      base.push({
        value: member.userId,
        label: member.name,
        icon: (
          <UserAvatar
            src={member.avatar ?? undefined}
            name={member.name}
            size={16}
            className="w-4 h-4 shrink-0"
          />
        ),
      });
    }

    return base;
  }, [members]);

  return (
    <div className="px-5 py-3.5 border-b border-gray-700/30 bg-gray-900/20 space-y-2.5">
      <div className="flex flex-col xl:flex-row gap-2">
        <PrimaryInput
          type="text"
          startIcon={<FiSearch className="w-4 h-4" />}
          value={filters.search}
          onChange={(e) => onFiltersChange({ search: e.target.value })}
          placeholder="Поиск по названию, #номеру или стеку..."
          aria-label="Поиск по задачам"
          className="w-full xl:w-72 shrink-0"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-2 flex-1 min-w-0">
          <PrimaryComboBox
            fieldName="area"
            data={TASK_AREA_OPTIONS}
            value={{ area: filters.area }}
            onChange={(patch) =>
              onFiltersChange({ area: String(patch.area || "ALL") })
            }
            placeholder="Все области"
            className="min-w-0"
          />

          <PrimaryComboBox
            fieldName="status"
            data={STATUS_FILTER_OPTIONS}
            value={{ status: filters.status }}
            onChange={(patch) =>
              onFiltersChange({
                status: (patch.status || "ALL") as TaskStatusFilter,
              })
            }
            placeholder="Все статусы"
            className="min-w-0"
          />

          <PrimaryComboBox
            fieldName="priority"
            data={PRIORITY_FILTER_OPTIONS}
            value={{ priority: filters.priority }}
            onChange={(patch) =>
              onFiltersChange({
                priority: (patch.priority || "ALL") as TaskPriorityFilter,
              })
            }
            placeholder="Все приоритеты"
            className="min-w-0"
          />

          <PrimaryComboBox
            fieldName="difficulty"
            data={DIFFICULTY_FILTER_OPTIONS}
            value={{ difficulty: filters.difficulty }}
            onChange={(patch) =>
              onFiltersChange({
                difficulty: (patch.difficulty || "ALL") as TaskDifficultyFilter,
              })
            }
            placeholder="Любая сложность"
            className="min-w-0"
          />

          <PrimaryComboBox
            fieldName="assignee"
            data={assigneeOptions}
            value={{ assignee: filters.assignee }}
            onChange={(patch) =>
              onFiltersChange({
                assignee: (patch.assignee || "ALL") as TaskAssigneeFilter,
              })
            }
            placeholder="Все исполнители"
            className="min-w-0"
          />

          <PrimaryComboBox
            fieldName="sortBy"
            data={SORT_OPTIONS}
            value={{ sortBy: filters.sortBy }}
            onChange={(patch) =>
              onFiltersChange({
                sortBy: (patch.sortBy || "status") as TaskSortBy,
              })
            }
            placeholder="Сортировка"
            className="min-w-0"
          />
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center justify-between gap-2 text-xs pt-1">
          <span className="inline-flex items-center gap-3 text-gray-400 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <FiLayers className="w-3.5 h-3.5 text-gray-500" />
              Найдено: <span className="text-white font-medium">{totalMatched}</span>
            </span>
            {filters.area !== "ALL" && (
              <span className="hidden sm:inline-flex items-center gap-1 text-gray-500">
                <FiCompass className="w-3 h-3" /> область
              </span>
            )}
            {filters.sortBy !== "status" && (
              <span className="hidden sm:inline-flex items-center gap-1 text-gray-500">
                <FiArrowDown className="w-3 h-3" /> сортировка
              </span>
            )}
          </span>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition cursor-pointer"
          >
            <FiX className="w-3.5 h-3.5" />
            <span>Сбросить фильтры</span>
          </button>
        </div>
      )}
    </div>
  );
};

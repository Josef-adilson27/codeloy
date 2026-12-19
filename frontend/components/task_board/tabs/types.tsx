import type { ComponentType, ReactNode } from "react";
import type {
  Task,
  TaskDifficulty,
  TaskPriority,
  TaskStatus,
} from "@/api/taskboard/types";
import type { Project } from "@/api/project/types";

export type TaskStatusFilter = "ALL" | "OVERDUE_ONLY" | TaskStatus;
export type TaskPriorityFilter = "ALL" | TaskPriority;
export type TaskDifficultyFilter = "ALL" | TaskDifficulty;
export type TaskAssigneeFilter = "ALL" | "MINE" | "UNASSIGNED" | string;
export type TaskSortBy =
  | "status"
  | "priority"
  | "difficulty"
  | "dueDate"
  | "newest"
  | "taskNumber";

export interface TaskboardFiltersState {
  search: string;
  area: string;
  status: TaskStatusFilter;
  priority: TaskPriorityFilter;
  difficulty: TaskDifficultyFilter;
  assignee: TaskAssigneeFilter;
  sortBy: TaskSortBy;
}

export const INITIAL_TASKBOARD_FILTERS: TaskboardFiltersState = {
  search: "",
  area: "ALL",
  status: "ALL",
  priority: "ALL",
  difficulty: "ALL",
  assignee: "ALL",
  sortBy: "status",
};

export interface TaskboardMember {
  userId: string;
  participantId?: string;
  name: string;
  avatar?: string | null;
  role?: string;
  status?: string;
}

export interface TaskboardStatsSummary {
  total: number;
  backlog: number;
  todo: number;
  inProgress: number;
  review: number;
  completed: number;
  deferred: number;
  overdue: number;
  unassigned: number;
}

export interface TaskboardTabContext {
  projectId: string;
  project: Project | null;
  currentUserId: string;
  isProjectTeamlead: boolean;
  members: TaskboardMember[];
  tasks: Task[];
  filteredTasks: Task[];
  stats: TaskboardStatsSummary;
  unreadByTask: Record<string, number>;
  isLoading: boolean;
  filters: TaskboardFiltersState;
  onFiltersChange: (patch: Partial<TaskboardFiltersState>) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  onCreateTask: () => void;
}

export interface TaskboardTabDefinition {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  badge?: (ctx: TaskboardTabContext) => number | string | undefined;
  render: (ctx: TaskboardTabContext) => ReactNode;
}

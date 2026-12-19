import {
  TASK_AREA_OPTIONS,
  type TaskAreaValue,
} from "@/constants/areas";

export type TaskStatus =
  | "BACKLOG"
  | "TODO"
  | "IN_PROGRESS"
  | "REVIEW"
  | "COMPLETED"
  | "OVERDUE"
  | "DEFERRED";

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type TaskDifficulty = "EASY" | "MEDIUM" | "HIGH" | "EXPERT";

export type TaskArea = TaskAreaValue;

export { TASK_AREA_OPTIONS };

export const TASK_STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "BACKLOG", label: "Бэклог" },
  { value: "TODO", label: "К выполнению" },
  { value: "IN_PROGRESS", label: "В работе" },
  { value: "REVIEW", label: "На проверке" },
  { value: "COMPLETED", label: "Завершено" },
];

export const TASK_DIFFICULTY_OPTIONS: {
  value: TaskDifficulty;
  label: string;
  points: number;
}[] = [
  { value: "EASY", label: "Лёгкая", points: 1 },
  { value: "MEDIUM", label: "Средняя", points: 3 },
  { value: "HIGH", label: "Сложная", points: 5 },
  { value: "EXPERT", label: "Экспертная", points: 8 },
];

// ============================================
// Task
// ============================================

export interface TaskAssigneeRef {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string | null;
  };
}

export interface Task {
  id: string;
  title: string;
  taskNumber: number;
  creatorId: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  difficulty: TaskDifficulty;
  area: TaskArea;
  dueDate: string | null;
  estimatedHours: number | null;
  technologies: string[];
  links: string[];
  commentsCount?: number;
  attachmentsCount: number;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  isOverdue: boolean;
  assigneeId: string | null;
  projectId: string;
  assignee?: TaskAssigneeRef | null;
  assignees?: TaskAssigneeRef[];

  _count?: {
    comments: number;
  };
}

export interface TaskStats {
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

// ============================================
// DTO
// ============================================
export interface CreateTask {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  difficulty?: TaskDifficulty;
  area: TaskArea;
  assigneeId: string | null;
  dueDate?: string;
  estimatedHours?: number;
  technologies?: string[];
  links?: string[];
}

export type UpdateTask = Partial<CreateTask>;

export interface UpdateTaskStatus {
  status: TaskStatus;
  comment?: string;
}

export interface TaskHistoryItem {
  id: string;
  taskId: string;
  task: { id: string; title: string; taskNumber: number };
  changedBy: string;
  fieldName: string;
  oldValue: string | null;
  newValue: string | null;
  changedAt: string;
  user: {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
  };
}

export interface TaskHistoryResponse {
  items: TaskHistoryItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ============================================
// Retrospective
// ============================================
export type RetrospectiveCategory =
  | "WENT_WELL"
  | "WILL_BE_GOOD"
  | "NEXT_STEPS";

export interface RetroAuthor {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
}

export interface RetroItem {
  id: string;
  projectId: string;
  authorId: string;
  weekStart: string;
  category: RetrospectiveCategory;
  content: string;
  isResolved: boolean;
  createdAt: string;
  updatedAt: string;
  author: RetroAuthor;
}

export interface RetroWeekSummary {
  weekStart: string;
  count: number;
}

export interface RetrospectiveResponse {
  weekStart: string;
  items: RetroItem[];
  availableWeeks: RetroWeekSummary[];
}

export interface CreateRetroItemPayload {
  weekStart: string;
  category: RetrospectiveCategory;
  content: string;
}

export interface UpdateRetroItemPayload {
  content?: string;
  category?: RetrospectiveCategory;
  isResolved?: boolean;
}

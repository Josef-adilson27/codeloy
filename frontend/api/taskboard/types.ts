
export type TaskStatus =
  | 'BACKLOG'
  | 'TODO'
  | 'IN_PROGRESS'
  | 'REVIEW'
  | 'COMPLETED'
  | 'OVERDUE'
  | 'DEFERRED';

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export type TaskType = 'BUG' | 'TASK' | 'EPIC' | 'RESEARCH';

export type TaskArea =
  | 'BACKEND'
  | 'FRONTEND'
  | 'DEVOPS'
  | 'QA'
  | 'SECURITY'
  | 'MOBILE'
  | 'AI'
  | 'ANALYTICS';

// Приводим value строго к значениям типов TaskArea, TaskStatus, TaskType
export const TASK_AREA_OPTIONS: { value: TaskArea; label: string }[] = [
  { value: "FRONTEND", label: "Frontend" },
  { value: "BACKEND", label: "Backend" },
  { value: "MOBILE", label: "Mobile" },
  { value: "DEVOPS", label: "DevOps" },
  { value: "QA", label: "QA" },
  { value: "SECURITY", label: "Security" },
  { value: "AI", label: "AI" },
  { value: "ANALYTICS", label: "Analytics" },
];

export const TASK_STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "BACKLOG", label: "Backlog" },
  { value: "TODO", label: "Todo" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "REVIEW", label: "Review" },
  { value: "COMPLETED", label: "Completed" },
];

export const TASK_TYPE_OPTIONS: { value: TaskType; label: string }[] = [
  { value: "BUG", label: "Bug" },
  { value: "TASK", label: "Task" },
  { value: "EPIC", label: "Epic" },
  { value: "RESEARCH", label: "Research" },
];

// ============================================
// Task
// ============================================
export interface Task {
  id: string;
  title: string;
  taskNumber: number
  creatorId:string
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  type: TaskType;
  area: TaskArea;
  dueDate: string | null;
  estimatedHours: number | null;
  technologies: string[];
  links: string[];
  commentsCount: number;
  attachmentsCount: number;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  isOverdue: boolean;
  assigneeId:number,
  projectId:number,
  assignee?: {
    id: string;
    user: {
      id: string;
      name: string;
      avatar: string;
    };
  } | null;
  
  _count?: {
    comments: number;
    taskMessages: number;
  };
}

// ============================================
// DTO
// ============================================
export interface CreateTask {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  type: TaskType;
  area: TaskArea;
  assigneeId: string|null;
  dueDate?: string;

}

export type UpdateTask = Partial<CreateTask>;

export interface UpdateTaskStatus {
  status: TaskStatus;
  comment?: string;
}



 export interface TaskHistoryItem {
  id: string;
  taskId: string;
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
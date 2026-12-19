import { Task } from "@/api/taskboard/types";


export interface MemberWorkloadRow {
  userId: string;
  name: string;
  avatar?: string | null;
  role?: string;
  completed: number;
  inProgress: number;
  review: number;
  todo: number;
  backlog: number;
  overdue: number;
  totalActive: number;
  totalAll: number;
  estimatedHours: number;
}

export interface DayCalendarEntry {
  dueTasks: Task[];
  completedTasks: Task[];
}

export interface CalendarCell {
  dateKey: string;
  day: number;
  inCurrentMonth: boolean;
}

export interface WorkloadSummaryData {
  completed: number;
  inProgress: number;
  review: number;
  overdue: number;
  unassigned: number;
  hours: number;
}
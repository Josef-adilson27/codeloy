// contexts/NotificationContext.tsx
"use client";

import {
  useDeleteAllNotifications,
  useDeleteNotification,
} from "@/api/notification/notification.hooks";
import { useTaskCommentsById } from "@/api/task_chat/task_chat.hooks";
import { useTask } from "@/api/taskboard/taskboard.hooks";
import { Task } from "@/api/taskboard/types";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
  useMemo,
} from "react";
import { toast } from "sonner";

interface TaskBoardContextType {
  isTaskMenuOpen: boolean;
  setIsTaskMenuOpen: (value: boolean) => void;
  taskId: string | null;
  setTaskId: (value: string | null) => void;
  task: Task | undefined;
}

const TaskBoardContext = createContext<TaskBoardContextType | undefined>(
  undefined,
);

export const TaskBoardProvider = ({ children }: { children: ReactNode }) => {

  const [isTaskMenuOpen, setIsTaskMenuOpen] = useState(false);
  const [taskId, setTaskId] = useState<string | null>(null);
  const {data:task} = useTask(taskId ?? "")

  // Сеттеры useState стабильны, поэтому в зависимостях только значения
  const value = useMemo<TaskBoardContextType>(
    () => ({ isTaskMenuOpen, setIsTaskMenuOpen, taskId, setTaskId,task }),
    [isTaskMenuOpen, taskId, task],
  );

  return (
    <TaskBoardContext.Provider value={value}>
      {children}
    </TaskBoardContext.Provider>
  );
};

export const useTaskBoard = () => {
  const context = useContext(TaskBoardContext);
  if (!context) {
    throw new Error("useTaskBoard must be used within TaskBoardProvider");
  }
  return context;
};

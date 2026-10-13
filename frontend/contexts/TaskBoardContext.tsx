// contexts/NotificationContext.tsx
"use client";

import {
  useDeleteAllNotifications,
  useDeleteNotification,
} from "@/api/notification/notification.hooks";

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
}

const TaskBoardContext = createContext<TaskBoardContextType | undefined>(
  undefined,
);

export const TaskBoardProvider = ({ children }: { children: ReactNode }) => {
  const [isTaskMenuOpen, setIsTaskMenuOpen] = useState(false);
  const [taskId, setTaskId] = useState<string | null>(null);

  const value: TaskBoardContextType = { isTaskMenuOpen, setIsTaskMenuOpen,taskId,setTaskId };

  return (
    <TaskBoardContext.Provider value={value}>
      {children}
    </TaskBoardContext.Provider>
  );
};
export const useTaskBoard = () => {
  const context = useContext(TaskBoardContext);
  if (!context) {
    throw new Error("useProjects must be used within TaskBoardProvider");
  }
  return context;
};

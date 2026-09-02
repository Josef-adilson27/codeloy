// contexts/NotificationContext.tsx
"use client";

import {
  useDeleteAllNotifications,
  useDeleteNotification,
} from "@/api/notification/notification.hooks";
import { NotificationType } from "@/types/notification";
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
}

const TaskBoardContext = createContext<TaskBoardContextType | undefined>(
  undefined,
);

export const TaskBoardProvider = ({ children }: { children: ReactNode }) => {

  const [isTaskMenuOpen, setIsTaskMenuOpen] = useState(false);
  const value: TaskBoardContextType = { isTaskMenuOpen, setIsTaskMenuOpen };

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
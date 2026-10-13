// contexts/ProjectChatContext.tsx
"use client";

import { useProjectsWithChats } from "@/api/project_chat/project_chat.hooks";
import { ProjectWithChatDto } from "@/api/project_chat/types";
import ChatPageSkeleton from "@/components/skeletons/ChatPageSkeleton";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

// ============================================
// ТИПЫ
// ============================================
interface ProjectChatContextType {
  // Состояние
  projects: ProjectWithChatDto[];
  selectedProjectId: string | null;
  selectedProject: ProjectWithChatDto | null;
  isLoading: boolean;
  error: Error | null;

  // Методы
  setSelectedProjectId: (id: string) => void;
  selectProjectById: (id: string) => void;
  selectFirstProject: () => void;
  refetchProjects: () => void;
}

// ============================================
// КОНТЕКСТ
// ============================================
const ProjectChatContext = createContext<ProjectChatContextType | undefined>(
  undefined,
);

// ============================================
// ПРОВАЙДЕР
// ============================================
export const ProjectChatProvider = ({ children }: { children: ReactNode }) => {
  const { data: projects, isLoading, error, refetch } = useProjectsWithChats();

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );

  // Вычисляем выбранный проект
  const selectedProject =
    projects?.find((p) => p.id === selectedProjectId) || null;

  //  Автоматически выбираем первый проект при загрузке
  useEffect(() => {
    if (projects && projects.length > 0 && !selectedProjectId) {
      setSelectedProjectId(projects[0].id);
    }
  }, [projects, selectedProjectId]);

  //  Сброс при смене списка проектов (если выбранный проект удален)
  useEffect(() => {
    if (selectedProjectId && projects && projects.length > 0) {
      const exists = projects.some((p) => p.id === selectedProjectId);
      if (!exists) {
        setSelectedProjectId(projects[0].id);
      }
    }
  }, [projects, selectedProjectId]);

  // Методы
  const selectProjectById = (id: string) => {
    setSelectedProjectId(id);
  };

  const selectFirstProject = () => {
    if (projects && projects.length > 0) {
      setSelectedProjectId(projects[0].id);
    }
  };

  if (isLoading && !projects) {
    return <ChatPageSkeleton />;
  }

  const value: ProjectChatContextType = {
    projects: projects || [],
    selectedProjectId,
    selectedProject,
    isLoading,
    error: error || null,
    setSelectedProjectId,
    selectProjectById,
    selectFirstProject,
    refetchProjects: refetch,
  };

  return (
    <ProjectChatContext.Provider value={value}>
      {children}
    </ProjectChatContext.Provider>
  );
};

// ============================================
// ХУК ДЛЯ ИСПОЛЬЗОВАНИЯ
// ============================================
export const useProjectChatContext = () => {
  const context = useContext(ProjectChatContext);
  if (!context) {
    throw new Error(
      "useProjectChatContext must be used within ProjectChatProvider",
    );
  }
  return context;
};

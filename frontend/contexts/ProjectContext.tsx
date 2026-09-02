// contexts/ProjectContext.tsx
"use client";


import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  ReactNode,
} from "react";
import { useCurrentProfileUser } from "./CurrentUserContext";
import { useGetCurrentUserProjects } from "@/api/project/project.hooks";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import { Project, ProjectParticipant } from "@/api/project/types";
import { DeveloperProjectsDetails, MentorProjectsDetails, TeamleadProjectsDetails } from "@/api/auth/types";

// ============================================
// ТИПЫ
// ============================================
type DetailedProject =
  | DeveloperProjectsDetails
  | MentorProjectsDetails
  | TeamleadProjectsDetails;

interface ProjectContextType {
  detailedProjects: DetailedProject[];
  projects: Project[] | undefined;
  activeProject: Project | null;
  isProjectsLoading: boolean;
  setActiveProject: (project: Project | null) => void;

  refetchProjects: () => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useCurrentProfileUser();

  const {
    data: projects_data,
    isLoading: isProjectsLoading,
    error: projectsError,
    refetch,
  } = useGetCurrentUserProjects();



  const projects = projects_data?.projects;
  const detailedProjects = projects_data?.detailedProjects as DetailedProject[] | undefined;

  //  Храним только ID активного проекта
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [detailedProjectsState, setDetailedProjectsState] = useState<DetailedProject[]>(
    detailedProjects ?? []
  );


  
  
  // ============================================
  // 1. ВЫЧИСЛЯЕМ АКТИВНЫЙ ПРОЕКТ ИЗ СПИСКА
  // ============================================
  const activeProject = useMemo(() => {
    if (!projects || projects.length === 0) {
      return null;
    }

    if (activeProjectId) {
      const found = projects.find((p) => p.id === activeProjectId);
      if (found) return found;
    }

    return projects[0];
  }, [projects, activeProjectId]);

  // ============================================
  // 2. УСТАНАВЛИВАЕМ АКТИВНЫЙ ПРОЕКТ
  // ============================================
  const setActiveProject = (project: Project | null) => {
    setActiveProjectId(project?.id || null);
  };

  // ============================================
  // 4. ОБНОВЛЯЕМ detailedProjects
  // ============================================
  useEffect(() => {
    if (!detailedProjects || !user?.role) {
      setDetailedProjectsState([]);
      return;
    }

    if (user.role === "DEVELOPER") {
      setDetailedProjectsState(
        detailedProjects ,
      );
    } else if (user.role === "TEAMLEAD") {
      setDetailedProjectsState(
        detailedProjects ,
      );
    } else if (user.role === "MENTOR") {
      setDetailedProjectsState(
        detailedProjects ,
      );
    } else {
      setDetailedProjectsState([]);
    }
  }, [detailedProjects, user?.role]);

  // ============================================
  // 5. ЗНАЧЕНИЕ КОНТЕКСТА
  // ============================================

  const value: ProjectContextType = {
    activeProject,
    detailedProjects: detailedProjectsState,
    projects,
    isProjectsLoading,
    setActiveProject,
    refetchProjects: refetch,
  };

  return (
    <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("useProjects must be used within ProjectProvider");
  }
  return context;
};


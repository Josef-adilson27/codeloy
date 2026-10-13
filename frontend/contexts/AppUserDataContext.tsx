"use client";

import {
  createContext,
  useContext,
  ReactNode,
  useEffect,
  useState,
  useMemo,
} from "react";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import { Loader } from "@/components/common/Loader";
import { useCurrentUserData, useRefreshToken } from "@/api/auth/auth.hooks";

import { PrimaryButton } from "@/components/ui/PrimaryButton";
import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  TeamleadProjectsDetails,
  User,
} from "@/api/auth/types";
import { Project } from "@/api/project/types";
import { useGetCurrentUserProjects } from "@/api/project/project.hooks";
import DashboardSkeleton from "@/components/skeletons/DashboardSkeletons";

type DetailedProject =
  | DeveloperProjectsDetails
  | MentorProjectsDetails
  | TeamleadProjectsDetails;


type CurrentUserContextType = {
  user: User;
  refetchUser: () => void;
  detailedProjects: DetailedProject[];
  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (project: Project | null) => void;
  isFetched: boolean;
  refetchProjects: () => void;
};

const UserContext = createContext<CurrentUserContextType | undefined>(
  undefined,
);

export const AppUserDataProvider = ({ children }: { children: ReactNode }) => {
  // === Хуки ===
  const {
    data: userData,
    isLoading: isUserLoading,
    error: userError,
    refetch: userRefetch,
  } = useCurrentUserData();

  const {
    data: projectsData,
    isLoading: isProjectsLoading,
    error: projectsError,
    refetch: projectsRefetch,
    isFetched: isProjectsFetched,
  } = useGetCurrentUserProjects();

  const refreshToken = useRefreshToken();

  // === Производные данные ===
  const user = userData?.user;
  const projects = projectsData?.projects;
  const detailedProjects = projectsData?.detailedProjects as
    | DetailedProject[]
    | undefined;

  // === Локальный стейт для активного проекта ===
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const activeProject = useMemo(() => {
    if (!projects || projects.length === 0) return null;

    if (activeProjectId) {
      const found = projects.find((p) => p.id === activeProjectId);
      if (found) return found;
    }

    return projects[0];
  }, [projects, activeProjectId]);

  const setActiveProject = (project: Project | null) => {
    setActiveProjectId(project?.id || null);
  };

  // === Отбор detailedProjects по роли ===
  const filteredDetailedProjects = useMemo(() => {
    if (!detailedProjects || !user?.role) return [];

    if (["DEVELOPER", "TEAMLEAD", "MENTOR"].includes(user.role)) {
      return detailedProjects;
    }

    return [];
  }, [detailedProjects, user?.role]);

  const updateToken = () => {
    refreshToken.mutateAsync();
  };

  // === Сессия истекла ===
  if (userError?.message?.includes("Не авторизован")) {
    return (
      <div className="flex justify-center items-center w-full">
        <div className="card-primary flex flex-col items-center gap-10 py-8 px-10">
          <p>Ваша сессия истекла. Пожалуйста обновитесь...</p>
          <PrimaryButton onClick={updateToken}>Обновить</PrimaryButton>
        </div>
      </div>
    );
  }

  // === Прочие ошибки при загрузке пользователя ===
  if (userError) {
    return <ErrorDisplay onRetry={userRefetch} message={userError.message} />;
  }

  // === Ошибка при загрузке проектов ===
  if (projectsError) {
    return (
      <ErrorDisplay onRetry={projectsRefetch} message={projectsError.message} />
    );
  }

  // === Данные ещё грузятся ===
  const isInitialLoading =  isUserLoading || (isProjectsLoading && !isProjectsFetched);

  if (isInitialLoading || !user || !projects) {
    return (
      <div className="flex justify-center items-center w-full min-h-screen">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <UserContext.Provider
      value={{
        user,
        refetchUser: userRefetch,
        activeProject,
        detailedProjects: filteredDetailedProjects,
        projects,
        setActiveProject,
        isFetched: isProjectsFetched,
        refetchProjects: projectsRefetch,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useAppUserData = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useAppUserData must be used within AppUserDataContext");
  }
  return context;
};

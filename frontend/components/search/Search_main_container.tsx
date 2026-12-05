"use client";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ProjectSearchFilters } from "./projectFilters/ProjectSearchFilters";
import UsersSearchingList from "./lists/UsersSerchingList";
import ProjectsSearchingList from "./lists/ProjectsSerchingList";

import { useGetUsersByFilters } from "@/api/user/user.hooks";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useGetProjectsByFilters } from "@/api/project/project.hooks";
// import { Loader } from "../common/Loader";
import { FiUsers } from "react-icons/fi";
import { LuFolderGit } from "react-icons/lu";
import { BackButton } from "../ui/BackButton";
import { UserSearchFilters } from "./userFilters/UserSearchFilters";
import { GetFilteredUsers } from "@/api/user/types";
import { GetFilteredProjects } from "@/api/project/types";
import { usePagination } from "../../hooks/usePagination";

import { ErrorDisplay } from "../common/ErrorDisplay";
import SearchSkeleton from "../skeletons/SearchSkeleton";
import SkeletonFactory from "../skeletons/SkeletonFactory";

export const SearchMainContainer = () => {
  const [activeTab, setActiveTab] = useState<"users" | "projects">("users");

  // Фильтры для пользователей
  const [usersFilters, setUsersFilters] = useState<GetFilteredUsers>({
    search: undefined,
    rating: undefined,
    tech: undefined,
    role: undefined,
  });
  
  // Фильтры для проектов
  const [projectsFilters, setProjectsFilters] = useState<GetFilteredProjects>({
    search: undefined,
    rating: undefined,
    tech: undefined,
    projectStatus: undefined,
  });
  
  const usersPagination = usePagination({ initialLimit: 10 });
  const projectsPagination = usePagination({ initialLimit: 5 });
  
  const {
    data: usersData,
    isLoading: isUsersLoading,
    isFetching: isUsersFetching,
    error: usersError,
  } = useGetUsersByFilters(
    activeTab,
    usersFilters,
    usersPagination.page,
    usersPagination.limit,
  );
 
  const {
    data: projectsData,
    isLoading: isProjectsLoading,
    isFetching: isProjectsFetching,
    error: projectsError,
  } = useGetProjectsByFilters(
    activeTab,
    projectsFilters,
    projectsPagination.page,
    projectsPagination.limit,
  );

  // Как только запрос вернул общее число элементов — обновляем totalItems.
  // Подставь реальное поле из ответа своего API вместо usersData?.total.
  useEffect(() => {
    if (usersData?.total !== undefined) {
      usersPagination.setTotalItems(usersData.total);
    }
  }, [usersData?.total, usersPagination]);

  useEffect(() => {
    if (projectsData?.total !== undefined) {
      projectsPagination.setTotalItems(projectsData.total);
    }
  }, [projectsData?.total, projectsPagination]);

  // Сброс всех фильтров
  const clearAllFilters = () => {
    setUsersFilters({
      search: undefined,
      rating: undefined,
      tech: undefined,
      role: undefined,
    });

    setProjectsFilters({
      search: undefined,
      rating: undefined,
      tech: undefined,
      projectStatus: undefined,
    });
  };

  const isUsersActive = activeTab === "users";
  const isProjectsActive = activeTab === "projects";

  const [isExpanded, setIsExpanded] = useState(false);
  

  const isLoading = isUsersActive ? isUsersLoading : isProjectsLoading;
  const isFetching = isUsersActive ? isUsersFetching : isProjectsFetching;
  const error = isUsersActive ? usersError : projectsError;

  const users = usersData?.users || [];
  const projects = projectsData?.projects || [];

  // Обработчик смены таба
  const handleTabChange = (tab: "users" | "projects") => {
    setActiveTab(tab);
  };

  const handleUsersFiltersChange = useCallback(
    (newFilters: GetFilteredUsers) => {
      setUsersFilters(newFilters);
    },
    [],
  );

  const handleProjectsFiltersChange = useCallback(
    (newFilters: GetFilteredProjects) => {
      setProjectsFilters(newFilters);
    },
    [],
  );

  if (isLoading) {
    return  <SkeletonFactory type="search.page"/>
  }
  
  // Состояние ошибки
  if (error) {
    return <ErrorDisplay message={error.message} />;
  }

  return (
    <div className="w-full  mx-auto ">
      {/* Заголовок */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Поиск</h1>
        <p className="text-gray-500 mt-1">
          Находите проекты и специалистов для совместной работы
        </p>
      </div>
      <div className="py-3">
        <BackButton onlyMobile />
      </div>
      {/* Основной контент */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Левая колонка: Табы + Фильтры */}
        <div className="xl:w-[380px] flex-shrink-0">
          {/* Табы */}
          <div className="flex gap-1 w-full card-primary p-1 w-fit mb-4">
            <PrimaryButton
              onClick={() => handleTabChange("users")}
              variant={isUsersActive ? "primary" : "transparent"}
              className="flex items-center gap-2 flex-1"
            >
              <FiUsers className="w-4 h-4" />
              Пользователи
              <span className="ml-1 px-1.5 py-0.5 text-xs bg-white/20 rounded-full">
                {usersData?.total || 0}
              </span>
            </PrimaryButton>

            <PrimaryButton
              onClick={() => handleTabChange("projects")}
              variant={isProjectsActive ? "primary" : "transparent"}
              className="flex items-center gap-2  flex-1"
            >
              <LuFolderGit className="w-4 h-4" />
              Проекты
              <span className="ml-1 px-1.5 py-0.5 text-xs bg-white/20 rounded-full">
                {projectsData?.total || 0}
              </span>
            </PrimaryButton>
          </div>

          {/* Фильтры */}
          <div className="card-primary rounded-xl p-4">
            {isUsersActive ? (
              <UserSearchFilters
                userFilters={usersFilters}
                onFiltersChange={handleUsersFiltersChange}
                isUsersLoading={isUsersLoading}
                onClear={clearAllFilters}
                isExpanded={isExpanded}
                setIsExpanded={setIsExpanded}
              />
            ) : (
              <ProjectSearchFilters
                projectsFilters={projectsFilters}
                onFiltersChange={handleProjectsFiltersChange}
                onClear={clearAllFilters}
                isProjectsLoading={isProjectsLoading}
                isExpanded={isExpanded}
                setIsExpanded={setIsExpanded}
              />
            )}
          </div>
        </div>
        <div className="flex-1">
          {isUsersActive ? (
            <UsersSearchingList
              users={users}
              isFetching={isFetching}
              clearAllFilters={clearAllFilters}
              page={usersPagination.page}
              totalPages={usersPagination.totalPages}
              onPageChange={usersPagination.goToPage}
              disabled={isUsersFetching}
            />
          ) : (
            <ProjectsSearchingList
              projects={projects}
              isFetching={isFetching}
              clearAllFilters={clearAllFilters}
              page={projectsPagination.page}
              totalPages={projectsPagination.totalPages}
              onPageChange={projectsPagination.goToPage}
              disabled={isProjectsFetching}
            />
          )}
        </div>
      </div>
    </div>
  );
};

"use client";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ProjectSearchFilters } from "./projectFilters/ProjectSearchFilters";
import UsersSearchingList from "./lists/UsersSerchingList";
import ProjectsSearchingList from "./lists/ProjectsSerchingList";

import { useGetUsersByFilters } from "@/api/user/user.hooks";
import { useCallback, useEffect, useState } from "react";
import { useGetProjectsByFilters } from "@/api/project/project.hooks";
import { FiUsers } from "react-icons/fi";
import { LuFolderGit } from "react-icons/lu";
import { BackButton } from "../ui/BackButton";
import { UserSearchFilters } from "./userFilters/UserSearchFilters";
import { GetFilteredUsers, UserSortBy } from "@/api/user/types";
import { GetFilteredProjects } from "@/api/project/types";
import { usePagination } from "../../hooks/usePagination";

import { ErrorDisplay } from "../common/ErrorDisplay";
import SkeletonFactory from "../skeletons/SkeletonFactory";

const EMPTY_USERS_FILTERS: GetFilteredUsers = {
  search: undefined,
  rating: undefined,
  tech: undefined,
  role: undefined,
  level: undefined,
  specialty: undefined,
  sortBy: "rating",
};

const EMPTY_PROJECTS_FILTERS: GetFilteredProjects = {
  search: undefined,
  rating: undefined,
  tech: undefined,
  projectStatus: undefined,
};

const ADMIN_USERS_FILTERS: GetFilteredUsers = {
  role: "ADMIN",
  sortBy: "rating",
};

export const SearchMainContainer = () => {
  const [activeTab, setActiveTab] = useState<"users" | "projects">("users");

  // Фильтры для пользователей
  const [usersFilters, setUsersFilters] =
    useState<GetFilteredUsers>(EMPTY_USERS_FILTERS);

  // Фильтры для проектов
  const [projectsFilters, setProjectsFilters] = useState<GetFilteredProjects>(
    EMPTY_PROJECTS_FILTERS,
  );

  const {
    page: usersPage,
    limit: usersLimit,
    totalPages: usersTotalPages,
    setTotalItems: setUsersTotalItems,
    goToPage: goToUsersPage,
    resetPage: resetUsersPage,
  } = usePagination({ initialLimit: 10 });

  const {
    page: projectsPage,
    limit: projectsLimit,
    totalPages: projectsTotalPages,
    setTotalItems: setProjectsTotalItems,
    goToPage: goToProjectsPage,
    resetPage: resetProjectsPage,
  } = usePagination({ initialLimit: 5 });

  const {
    data: usersData,
    isLoading: isUsersLoading,
    isFetching: isUsersFetching,
    error: usersError,
  } = useGetUsersByFilters(activeTab, usersFilters, usersPage, usersLimit);

  const {
    data: adminsData,
    isLoading: isAdminsLoading,
  } = useGetUsersByFilters(activeTab, ADMIN_USERS_FILTERS, 1, 50, {
    enabled: activeTab === "users",
  });

  const {
    data: projectsData,
    isLoading: isProjectsLoading,
    isFetching: isProjectsFetching,
    error: projectsError,
  } = useGetProjectsByFilters(
    activeTab,
    projectsFilters,
    projectsPage,
    projectsLimit,
  );

  useEffect(() => {
    if (usersData?.total !== undefined) {
      setUsersTotalItems(usersData.total);
    }
  }, [usersData?.total, setUsersTotalItems]);

  useEffect(() => {
    if (projectsData?.total !== undefined) {
      setProjectsTotalItems(projectsData.total);
    }
  }, [projectsData?.total, setProjectsTotalItems]);

  const clearUsersFilters = useCallback(() => {
    setUsersFilters(EMPTY_USERS_FILTERS);
    resetUsersPage();
  }, [resetUsersPage]);

  const clearProjectsFilters = useCallback(() => {
    setProjectsFilters(EMPTY_PROJECTS_FILTERS);
    resetProjectsPage();
  }, [resetProjectsPage]);

  const isUsersActive = activeTab === "users";
  const isProjectsActive = activeTab === "projects";

  const [isExpanded, setIsExpanded] = useState(false);

  const isLoading = isUsersActive ? isUsersLoading : isProjectsLoading;
  const isFetching = isUsersActive ? isUsersFetching : isProjectsFetching;
  const error = isUsersActive ? usersError : projectsError;

  const users = usersData?.users || [];
  const admins = adminsData?.users || [];
  const projects = projectsData?.projects || [];

  const handleTabChange = useCallback((tab: "users" | "projects") => {
    setActiveTab(tab);
  }, []);

  const handleUsersFiltersChange = useCallback(
    (newFilters: GetFilteredUsers) => {
      setUsersFilters(newFilters);
      resetUsersPage();
    },
    [resetUsersPage],
  );

  const handleUsersSortChange = useCallback(
    (sortBy: UserSortBy) => {
      setUsersFilters((prev) => ({ ...prev, sortBy }));
      resetUsersPage();
    },
    [resetUsersPage],
  );

  const handleProjectsFiltersChange = useCallback(
    (newFilters: GetFilteredProjects) => {
      setProjectsFilters(newFilters);
      resetProjectsPage();
    },
    [resetProjectsPage],
  );

  if (isLoading) {
    return <SkeletonFactory type="search.page" />;
  }

  // Состояние ошибки
  if (error) {
    return <ErrorDisplay message={error.message} />;
  }

  return (
    <div className="w-full mx-auto pb-8">
      {/* Заголовок */}
      <div className="mb-5">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Поиск и рейтинг</h1>
        <p className="text-sm sm:text-base text-gray-400 mt-1">
          Рейтинг разработчиков, поиск специалистов и проектов для совместной работы
        </p>
      </div>
      <div className="pb-3 md:hidden">
        <BackButton onlyMobile />
      </div>

      {/* Основной контент: Табы и фильтры сверху, результаты ниже */}
      <div className="flex flex-col gap-6">
        {/* Верхняя панель: Табы + Фильтры */}
        <div className="w-full space-y-4">
          {/* Табы */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 w-full sm:w-fit">
            <PrimaryButton
              onClick={() => handleTabChange("users")}
              variant={isUsersActive ? "primary" : "gray_800"}
              className="flex items-center justify-center gap-2 !w-full sm:!w-auto rounded-xl whitespace-nowrap"
            >
              <FiUsers className="w-4 h-4 shrink-0" />
              <span>Пользователи</span>
              {usersData?.total !== undefined && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-white/20 rounded-md tabular-nums">
                  {usersData.total}
                </span>
              )}
            </PrimaryButton>

            <PrimaryButton
              onClick={() => handleTabChange("projects")}
              variant={isProjectsActive ? "primary" : "gray_800"}
              className="flex items-center justify-center gap-2 !w-full sm:!w-auto rounded-xl whitespace-nowrap"
            >
              <LuFolderGit className="w-4 h-4 shrink-0" />
              <span>Проекты</span>
              {projectsData?.total !== undefined && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-white/20 rounded-md tabular-nums">
                  {projectsData.total}
                </span>
              )}
            </PrimaryButton>
          </div>

          {/* Фильтры сверху */}
          <div className="card-primary rounded-2xl p-4 sm:p-6">
            {isUsersActive ? (
              <UserSearchFilters
                userFilters={usersFilters}
                onFiltersChange={handleUsersFiltersChange}
                isUsersLoading={isUsersLoading}
                onClear={clearUsersFilters}
                isExpanded={isExpanded}
                setIsExpanded={setIsExpanded}
              />
            ) : (
              <ProjectSearchFilters
                projectsFilters={projectsFilters}
                onFiltersChange={handleProjectsFiltersChange}
                onClear={clearProjectsFilters}
                isProjectsLoading={isProjectsLoading}
                isExpanded={isExpanded}
                setIsExpanded={setIsExpanded}
              />
            )}
          </div>
        </div>

        {/* Результаты поиска */}
        <div className="w-full min-w-0">
          {isUsersActive ? (
            <UsersSearchingList
              users={users}
              admins={admins}
              isAdminsLoading={isAdminsLoading}
              total={usersData?.total}
              isFetching={isFetching}
              clearAllFilters={clearUsersFilters}
              page={usersPage}
              limit={usersLimit}
              totalPages={usersTotalPages}
              onPageChange={goToUsersPage}
              sortBy={usersFilters.sortBy ?? "rating"}
              onSortChange={handleUsersSortChange}
              myRank={usersData?.myRank}
              myRating={usersData?.myRating}
              disabled={isUsersFetching}
            />
          ) : (
            <ProjectsSearchingList
              projects={projects}
              total={projectsData?.total}
              isFetching={isFetching}
              clearAllFilters={clearProjectsFilters}
              page={projectsPage}
              totalPages={projectsTotalPages}
              onPageChange={goToProjectsPage}
              disabled={isProjectsFetching}
            />
          )}
        </div>
      </div>
    </div>
  );
};
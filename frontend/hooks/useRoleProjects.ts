import { DeveloperProjectsDetails, MentorProjectsDetails, TeamleadProjectsDetails, User } from "@/api/auth/types";
import { useEffect, useMemo } from "react";
import { usePagination } from "./usePagination";

export type RoleProjectsPayload =
  | { type: "DEVELOPER"; projects: DeveloperProjectsDetails[] }
  | { type: "TEAMLEAD"; projects: TeamleadProjectsDetails[] }
  | { type: "MENTOR"; projects: MentorProjectsDetails[] }
  | { type: "ADMIN"; projects: [] };

export const extractRoleProjectsPayload = (user: User): RoleProjectsPayload => {
  switch (user.role) {
    case "DEVELOPER":
      return {
        type: "DEVELOPER",
        projects: user.developerProjectsDetails ?? [],
      };
    case "TEAMLEAD":
      return {
        type: "TEAMLEAD",
        projects: user.teamleadProjectsDetails ?? [],
      };
    case "MENTOR":
      return {
        type: "MENTOR",
        projects: user.mentorProjectsDetails ?? [],
      };
    default:
      return { type: "ADMIN", projects: [] };
  }
};

export const useRoleProjects = (user: User, initialLimit = 3) => {
  const payload = useMemo(() => extractRoleProjectsPayload(user), [user]);

  const { page, limit, totalPages, goToPage, resetPage, setTotalItems } =
    usePagination({
      initialPage: 1,
      initialLimit,
    });

  useEffect(() => {
    setTotalItems(payload.projects.length);
  }, [payload.projects.length, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [user.id, user.role, resetPage]);

  const paginatedPayload = useMemo((): RoleProjectsPayload => {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    switch (payload.type) {
      case "DEVELOPER":
        return {
          type: "DEVELOPER",
          projects: payload.projects.slice(startIndex, endIndex),
        };
      case "TEAMLEAD":
        return {
          type: "TEAMLEAD",
          projects: payload.projects.slice(startIndex, endIndex),
        };
      case "MENTOR":
        return {
          type: "MENTOR",
          projects: payload.projects.slice(startIndex, endIndex),
        };
      case "ADMIN":
      default:
        return { type: "ADMIN", projects: [] };
    }
  }, [payload, page, limit]);

  return {
    detailedProjects:payload.projects,
    payload,
    paginatedPayload,
    totalCount: payload.projects.length,
    page,
    limit,
    totalPages,
    goToPage,
    resetPage,
  };
};
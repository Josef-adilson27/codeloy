import type { User, UserRole } from "../auth/types";

export type UserSortBy = "rating" | "projects" | "experience";
export type UserSortOrder = "asc" | "desc";

export type UserLevelFilter =
  | "JUNIOR"
  | "MIDDLE"
  | "SENIOR"
  | "LEAD"
  | "ARCHTECT";

export type UserSpecialtyFilter =
  | "ALL"
  | "FRONTEND"
  | "BACKEND"
  | "FULLSTACK"
  | "MOBILE"
  | "DEVOPS"
  | "QA"
  | "DESIGN"
  | "DATA";

export interface GetFilteredUsers {
  id?: string;
  search?: string;
  rating?: number;
  tech?: string[];
  role?: UserRole;
  level?: UserLevelFilter;
  sortBy?: UserSortBy;
  sortOrder?: UserSortOrder;
  specialty?: UserSpecialtyFilter;
  onlyAvailable?: boolean;
  minExperience?: number;
  minProjects?: number;
  page?: number;
  limit?: number;
}

export type RankedUser = User & {
  rank?: number | null;
  isBusy?: boolean;
};

export interface GetFilteredUsersResponse {
  users: RankedUser[];
  total: number;
  roleTotal?: number;
  page: number;
  limit: number;
  totalPages: number;
  myRank?: number | null;
  myTabRank?: number | null;
  myRating?: number | null;
  specialtyCounts?: Record<UserSpecialtyFilter, number>;
}

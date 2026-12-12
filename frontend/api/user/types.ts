import { UserRole } from "../auth/types";

export type UserSortBy = "rating" | "projects" | "experience";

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
  specialty?: UserSpecialtyFilter;
  page?: number;
  limit?: number;
}

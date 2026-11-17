import { UserRole } from "../auth/types";

export interface GetFilteredUsers {
  id?: string;
  search?: string;
  rating?: number;
  tech?: string[];
  role?: UserRole;
  page?: number;
  limit?: number;
}


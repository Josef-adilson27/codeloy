import { UserRole } from "@/api/auth/types";

export type UserExperienceAuthor = {
  id: string;
  name: string;
  avatar?: string | null;
  role?: UserRole;
  specialization?: string | null;
};

export type UserExperienceType = {
  id?: string;
  userId?: string;
  companyName: string;
  companyLogo?: string;
  companyUrl?: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
  techStack: string[];
  createdAt?: string;
  updatedAt?: string;
  user?: UserExperienceAuthor;
};

export type UserExperienceType = {
  id?: string;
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
};

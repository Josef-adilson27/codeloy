// types/experience.types.ts

export type ExperienceType = 'current' | 'past';

export type UserExperienceType = {
  id: string;
  companyName: string;
  companyLogo?: string;      // Загруженный пользователем
  companyUrl?: string;       // Сайт компании (для Clearbit/Favicon)
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
  techStack: string[];
};



export type LogoSource = 'uploaded' | 'clearbit' | 'favicon' | 'fallback';
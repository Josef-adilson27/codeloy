
export type Vacancy = {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  techStack: string[];
  level: 'Junior' | 'Middle' | 'Senior' | 'Lead' | 'Architect';
  salary: {
    from: number;
    to: number;
    currency: string;
    period: 'month' | 'hour' | 'year';
  };
  location: string;
  locationType: 'remote' | 'office' | 'hybrid';
  experience: number;
  employmentType: 'full' | 'part' | 'project' | 'internship';
  applicantsCount: number;
  viewsCount: number;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: string;
  deadline?: string;
  skills: string[];
  benefits: string[];
  companyDescription?: string;
  contactPerson: {
    name: string;
    position: string;
    email: string;
    phone?: string;
    avatar?: string;
  };
};
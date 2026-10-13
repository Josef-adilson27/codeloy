export interface ProfileFormData {
  name: string;
  email: string;
  github: string;
  bio: string;
  location: string;
  experience: string;
  techStack: string[];
}

export interface ProfileFormErrors {
  name?: string;
  email?: string;
 github?: string;
 bio?: string;
  experience?: string;
  location?: string;
  description?: string;
  techStack?: string;
}

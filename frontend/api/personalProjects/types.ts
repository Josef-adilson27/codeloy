export interface PersonalProjectAuthor {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
  specialization?: string | null;
}

export interface PersonalProjectResponse {
  id: string;
  userId?: string;
  name: string;
  description: string | null;
  markdownContent?: string;
  adrContent?: string;
  techStack?: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  /** @deprecated legacy alias */
  githubLink?: string;
  /** @deprecated legacy alias */
  liveLink?: string;
  user?: PersonalProjectAuthor;
  createdAt: string;
  updatedAt?: string;
}

export interface CreatePersonalProjectDto {
  name: string;
  description: string;
  markdownContent?: string;
  adrContent?: string;
  techStack?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface UpdatePersonalProjectDto {
  name?: string;
  description?: string;
  markdownContent?: string;
  adrContent?: string;
  techStack?: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
}

export interface DeletePersonalProjectResponse {
  success: boolean;
  id: string;
}

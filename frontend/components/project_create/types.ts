
export interface FormErrors {
  name?: string;
  description?: string;
  techStack?: string;
  maxParticipants?: string;
  level?: string;
  githubRepo?: string;
  mentorEmail?: string;
  teamleadEmail?: string;
}

export interface FormData {
  name: string;
  description: string;
  techStack: string;
  maxParticipants: number;
  level: "junior" | "middle" | "senior";
  githubRepo: string;
  mentorEmail: string;
  teamleadEmail: string;
}

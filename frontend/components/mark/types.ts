export interface RatingCriteria {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  value: number;
}

export interface DeveloperRating {
  userId: string;
  teamleadId: string;
  projectId: string;
  criteria: Record<string, number>;
  comment: string;
}

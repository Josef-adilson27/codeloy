export interface IdeaAuthor {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
}

export interface IdeaProject {
  id: string;
  authorId: string;
  title: string;
  description: string;
  markdownContent: string;
  githubUrl: string | null;
  liveUrl: string | null;
  category: string | null;
  techStack: string[];

  averageRating: number;
  ratingsCount: number;
  myRating: number | null;
  commentsCount: number;
  author: IdeaAuthor;
  createdAt: string;
  updatedAt: string;
}

export type IdeaSortField =
  | "createdAt"
  | "averageRating"
  | "ratingsCount"
  | "title";

export type IdeaSortOrder = "asc" | "desc";

export interface GetIdeasParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  techStack?: string[];
  minRating?: number;
  authorId?: string;
  hasGithub?: boolean;
  hasLiveUrl?: boolean;
  sortBy?: IdeaSortField;
  sortOrder?: IdeaSortOrder;
}

export interface GetIdeasResponse {
  items: IdeaProject[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateIdeaDto {
  title: string;
  description: string;
  markdownContent?: string;
  githubUrl?: string;
  liveUrl?: string;
  category?: string;
  techStack?: string[];
  imageUrl?: string;
}

export interface UpdateIdeaDto {
  title?: string;
  description?: string;
  markdownContent?: string;
  githubUrl?: string | null;
  liveUrl?: string | null;
  category?: string | null;
  techStack?: string[];
  imageUrl?: string | null;
}

export interface RateIdeaResponse {
  ideaId: string;
  myRating: number | null;
  averageRating: number;
  ratingsCount: number;
}

export interface DeleteIdeaResponse {
  success: boolean;
  id: string;
}

export interface IdeaComment {
  id: string;
  userId: string;
  ideaId: string;
  text: string;
  parentId: string | null;
  user: IdeaAuthor;
  replyTo?: {
    commentId: string;
    userId: string;
    userName: string;
  };
  replies: IdeaComment[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateIdeaCommentDto {
  text: string;
  parentId?: string;
}

export interface UpdateIdeaCommentDto {
  text: string;
}

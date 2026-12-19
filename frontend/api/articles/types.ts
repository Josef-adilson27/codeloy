export interface ArticleAuthor {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
}

export interface Article {
  id: string;
  authorId: string;
  title: string;
  description: string | null;
  content: string;
  markdownContent: string;
  category: string | null;
  tags: string[];
  coverUrl: string | null;
  readTimeMinutes: number;
  isPublished: boolean;
  likesCount: number;
  viewsCount: number;
  isLiked: boolean;
  commentsCount: number;
  author: ArticleAuthor;
  createdAt: string;
  updatedAt: string;
}

export type ArticleSortField =
  | "createdAt"
  | "likesCount"
  | "readTimeMinutes"
  | "title";

export type ArticleSortOrder = "asc" | "desc";

export interface GetArticlesParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  tags?: string[];
  authorId?: string;
  onlyDrafts?: boolean;
  sortBy?: ArticleSortField;
  sortOrder?: ArticleSortOrder;
}

export interface GetArticlesResponse {
  items: Article[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateArticleDto {
  title: string;
  description?: string;
  content?: string;
  markdownContent: string;
  category?: string;
  tags?: string[];
  coverUrl?: string;
  isPublished?: boolean;
}

export interface UpdateArticleDto {
  title?: string;
  description?: string | null;
  content?: string;
  markdownContent?: string;
  category?: string | null;
  tags?: string[];
  coverUrl?: string | null;
  isPublished?: boolean;
}

export interface ToggleArticleLikeResponse {
  articleId: string;
  isLiked: boolean;
  likesCount: number;
}

export interface DeleteArticleResponse {
  success: boolean;
  id: string;
}

export interface ArticleComment {
  id: string;
  userId: string;
  articleId: string;
  text: string;
  parentId: string | null;
  user: ArticleAuthor;
  replyTo?: {
    commentId: string;
    userId: string;
    userName: string;
  };
  replies: ArticleComment[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateArticleCommentDto {
  text: string;
  parentId?: string;
}

export interface UpdateArticleCommentDto {
  text: string;
}

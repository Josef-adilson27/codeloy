import { baseApi } from "../base_api/base_api";
import { buildQuery } from "../utils/buildQuery";
import {
  Article,
  ArticleComment,
  CreateArticleCommentDto,
  CreateArticleDto,
  DeleteArticleResponse,
  GetArticlesParams,
  GetArticlesResponse,
  ToggleArticleLikeResponse,
  UpdateArticleCommentDto,
  UpdateArticleDto,
} from "./types";

class ArticlesApi {

  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getArticles = async (
    params: GetArticlesParams = {},
  ): Promise<GetArticlesResponse> => {
    const query = buildQuery(params);
    return this.baseApi.request<GetArticlesResponse>(`/api/articles${query}`, {
      method: "GET",
    });
  };

  getArticleById = async (id: string): Promise<Article> => {
    return this.baseApi.request<Article>(`/api/articles/${id}`, {
      method: "GET",
    });
  };

  recordView = async (
    id: string,
  ): Promise<{ articleId: string; viewsCount: number }> => {
    return this.baseApi.request<{ articleId: string; viewsCount: number }>(
      `/api/articles/${id}/view`,
      {
        method: "POST",
      },
    );
  };

  createArticle = async (data: CreateArticleDto): Promise<Article> => {
    return this.baseApi.request<Article>(`/api/articles`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };
  
  updateArticle = async (
    id: string,
    data: UpdateArticleDto,
  ): Promise<Article> => {
    return this.baseApi.request<Article>(`/api/articles/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  };

  deleteArticle = async (id: string): Promise<DeleteArticleResponse> => {
    return this.baseApi.request<DeleteArticleResponse>(`/api/articles/${id}`, {
      method: "DELETE",
    });
  };

  toggleLike = async (id: string): Promise<ToggleArticleLikeResponse> => {
    return this.baseApi.request<ToggleArticleLikeResponse>(
      `/api/articles/${id}/like`,
      {
        method: "POST",
      },
    );
  };

  getComments = async (articleId: string): Promise<ArticleComment[]> => {
    const res = await this.baseApi.request<ArticleComment[] | null>(
      `/api/articles/${articleId}/comments`,
      { method: "GET" },
    );
    return res ?? [];
  };

  createComment = async (
    articleId: string,
    data: CreateArticleCommentDto,
  ): Promise<ArticleComment> => {
    return this.baseApi.request<ArticleComment>(
      `/api/articles/${articleId}/comments`,
      {
        method: "POST",
        body: JSON.stringify(data),
      },
    );
  };

  updateComment = async (
    commentId: string,
    data: UpdateArticleCommentDto,
  ): Promise<ArticleComment> => {
    return this.baseApi.request<ArticleComment>(
      `/api/articles/comments/${commentId}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      },
    );
  };

  deleteComment = async (
    commentId: string,
  ): Promise<{ success: boolean; id: string }> => {
    return this.baseApi.request<{ success: boolean; id: string }>(
      `/api/articles/comments/${commentId}`,
      {
        method: "DELETE",
      },
    );
  };

}

export const articlesApi = new ArticlesApi();
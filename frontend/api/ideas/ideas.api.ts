import { baseApi } from "../base_api/base_api";
import { buildQuery } from "../utils/buildQuery";
import {
  CreateIdeaCommentDto,
  CreateIdeaDto,
  DeleteIdeaResponse,
  GetIdeasParams,
  GetIdeasResponse,
  IdeaComment,
  IdeaProject,
  RateIdeaResponse,
  UpdateIdeaCommentDto,
  UpdateIdeaDto,
} from "./types";

class IdeasApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getIdeas = async (params: GetIdeasParams = {}): Promise<GetIdeasResponse> => {
    const query = buildQuery(params);
    return this.baseApi.request<GetIdeasResponse>(`/api/ideas${query}`, {
      method: "GET",
    });
  };

  getIdeaById = async (id: string): Promise<IdeaProject> => {
    return this.baseApi.request<IdeaProject>(`/api/ideas/${id}`, {
      method: "GET",
    });
  };

  createIdea = async (data: CreateIdeaDto): Promise<IdeaProject> => {
    return this.baseApi.request<IdeaProject>(`/api/ideas`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  updateIdea = async (
    id: string,
    data: UpdateIdeaDto,
  ): Promise<IdeaProject> => {
    return this.baseApi.request<IdeaProject>(`/api/ideas/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  };

  deleteIdea = async (id: string): Promise<DeleteIdeaResponse> => {
    return this.baseApi.request<DeleteIdeaResponse>(`/api/ideas/${id}`, {
      method: "DELETE",
    });
  };

  rateIdea = async (id: string, value: number): Promise<RateIdeaResponse> => {
    return this.baseApi.request<RateIdeaResponse>(`/api/ideas/${id}/rate`, {
      method: "POST",
      body: JSON.stringify({ value }),
    });
  };

  removeRating = async (id: string): Promise<RateIdeaResponse> => {
    return this.baseApi.request<RateIdeaResponse>(`/api/ideas/${id}/rate`, {
      method: "DELETE",
    });
  };

  getComments = async (ideaId: string): Promise<IdeaComment[]> => {
    const res = await this.baseApi.request<IdeaComment[] | null>(
      `/api/ideas/${ideaId}/comments`,
      { method: "GET" },
    );
    return res ?? [];
  };

  createComment = async (
    ideaId: string,
    data: CreateIdeaCommentDto,
  ): Promise<IdeaComment> => {
    return this.baseApi.request<IdeaComment>(`/api/ideas/${ideaId}/comments`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  updateComment = async (
    commentId: string,
    data: UpdateIdeaCommentDto,
  ): Promise<IdeaComment> => {
    return this.baseApi.request<IdeaComment>(
      `/api/ideas/comments/${commentId}`,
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
      `/api/ideas/comments/${commentId}`,
      {
        method: "DELETE",
      },
    );
  };
}

export const ideasApi = new IdeasApi();

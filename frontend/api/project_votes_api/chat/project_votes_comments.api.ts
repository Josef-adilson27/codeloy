import { baseApi } from "../../base_api/base_api";
import { VotingProjectComment } from "./types";

class ProjectVoteCommentsApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getProjectCommentsById = async (
    projectId: string,
  ): Promise<VotingProjectComment[] | null> => {
    return this.baseApi.request<VotingProjectComment[] | null>(
      `/api/votes_comments/${projectId}`,
      { method: "GET" },
    );
  };

  createComment = async (data: {
    projectId: string;
    text: string;
    parentId?: string;
  }) => {
    return this.baseApi.request(`/api/votes_comments/${data.projectId}`, {
      method: "POST",
      body: JSON.stringify({ text: data.text, parentId: data.parentId }),
    });
  };

  updateComment = async (data: {
    commentId: string;
    text: string;
    parentId?: string;
  }) => {
    return this.baseApi.request(`/api/votes_comments/${data.commentId}`, {
      method: "PATCH",
      body: JSON.stringify({ text: data.text }),
    });
  };

  deleteComment = async (commentId: string) => {
    return this.baseApi.request(`/api/votes_comments/${commentId}`, {
      method: "DELETE",
    });
  };
}

export const projectVoteCommentsApi = new ProjectVoteCommentsApi();

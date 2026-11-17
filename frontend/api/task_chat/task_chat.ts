import { baseApi } from "../base_api/base_api";
import { TaskProjectComment } from "./types";

class TaskCommentsApi {
  getTaskCommentsById = async (
    taskId: string,
  ) : Promise<TaskProjectComment[]> => {
    return baseApi.request(`/api/task_chat/${taskId}`, {
      method: "GET",
    });
  };

  createComment = async (data: {
    taskId: string;
    text: string;
    parentId?: string;
  }) => {
    return baseApi.request(`/api/task_chat/${data.taskId}`, {
      method: "POST",
      body: JSON.stringify({ text: data.text, parentId: data.parentId }),
    });
  };

  updateComment = async (data: { commentId: string; text: string }) => {
    return baseApi.request(`/api/task_chat/${data.commentId}`, {
      method: "PATCH",
      body: JSON.stringify({ text: data.text }),
    });
  };

  deleteComment = async (commentId: string) => {
    return baseApi.request(`/api/task_chat/${commentId}`, {
      method: "DELETE",
    });
  };

  commentsAsRead = async (taskId: string) => {
    return baseApi.request(`/api/task_chat/read/${taskId}`, {
      method: "POST",
    });
  };

  getUnreadCounts = async (projectId: string): Promise<Record<string, number>> => {
    return baseApi.request(
      `/api/task_chat/unread-counts/${projectId}`,
      {
        method: "GET",
      },
    );
  };
  
}

export const taskCommentsApi = new TaskCommentsApi();

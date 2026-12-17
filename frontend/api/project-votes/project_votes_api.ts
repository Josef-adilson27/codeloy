import { baseApi } from "../base_api/base_api";
import { buildQuery } from "../utils/buildQuery";
import { VoteResponseDto } from "./types";
import {
  CreateVotingProject,
  DeleteResult,
  PickUpResult,
  ToggleVoteResult,
  UpdateProjectVouteDto,
  VoteStats,
  VotingProject,
  GetVotingProjectsResponse,
  GetVotingProjectsParams,
  LaunchProject,
} from "./types";

class ProjectVoteApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАЯВКИ
  // ============================================

  getAllVotingProjects = async (
    data: GetVotingProjectsParams,
  ): Promise<GetVotingProjectsResponse> => {
    const query = buildQuery(data);
    return this.baseApi.request<GetVotingProjectsResponse>(
      `/api/votes/votes${query}`,
      { method: "GET" },
    );
  };

  // ============================================
  // 2. ПОЛУЧИТЬ ЗАЯВКУ ПО ID
  // ============================================
  getVotingProjectById = async (id: string): Promise<VotingProject> => {
    return this.baseApi.request<VotingProject>(`/api/votes/project/${id}`, {
      method: "GET",
    });
  };

  // ============================================
  // 3. СОЗДАТЬ ЗАЯВКУ
  // ============================================
  createVotingProject = async (
    data: CreateVotingProject,
  ): Promise<VotingProject> => {
    return this.baseApi.request<VotingProject>(`/api/votes/create_project`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  // ============================================
  // 4. ОБНОВИТЬ ЗАЯВКУ
  // ============================================
  updateVote = async (data: {
    id: string;
    data: UpdateProjectVouteDto;
  }): Promise<VotingProject> => {
    return this.baseApi.request<VotingProject>(
      `/api/votes/update_voting_project/${data.id}`,
      {
        method: "PUT",
        body: JSON.stringify(data.data),
      },
    );
  };

  // ============================================
  // 5. УДАЛИТЬ ЗАЯВКУ
  // ============================================
  deleteVotingProject = (id: string): Promise<DeleteResult> => {
    return this.baseApi.request<DeleteResult>(
      `/api/votes/delete_voting_project/${id}`,
      {
        method: "DELETE",
      },
    );
  };

  // ============================================
  // 6. ПРОГОЛОСОВАТЬ / ОТЗВАТЬ ГОЛОС (TOGGLE)
  // ============================================
  createProjectVotes = (id: string): Promise<ToggleVoteResult> => {
    return this.baseApi.request<ToggleVoteResult>(`/api/votes/vote/${id}`, {
      method: "POST",
    });
  };

  // ============================================
  // 7. ПОЛУЧИТЬ СТАТИСТИКУ
  // ============================================
  getStats = (): Promise<VoteStats> => {
    return this.baseApi.request<VoteStats>(`/api/votes/stats`, {
      method: "GET",
    });
  };

  // ============================================
  // 8. ПОЛУЧИТЬ МОИ ПРОЕКТЫ
  // ============================================
  getMyProjects = async (): Promise<VoteResponseDto> => {
    return this.baseApi.request<VoteResponseDto>(`/api/votes/my_projects`, {
      method: "GET",
    });
  };

  // ============================================
  // 13. ТИМЛИД БЕРЕТ ПРОЕКТ (чужой)
  // меняем статус прокта.
  // добавлям голос.
  // ============================================
  takeProjectByTemlead = async (data: {
    projectId: string;
  }): Promise<PickUpResult> => {
    return this.baseApi.request<PickUpResult>(
      `/api/votes/take_by_teamlead/${data.projectId}`,
      {
        method: "POST",
      },
    );
  };

  // ============================================
  // 12. ТИМЛИД ПОКИДАЕТ ПРОЕКТ
  // меняем статус прокта.
  // снимаем голос.
  // ============================================
  leaveProjectByTemlead = async (data: {
    projectId: string;
    reason?: string;
  }) => {
    return this.baseApi.request(
      `/api/votes/leave_by_teamlead/${data.projectId}`,
      {
        method: "POST",
        body: JSON.stringify({ reason: data.reason }),
      },
    );
  };

  // ============================================
  // 13. ИНЦИАТОР(ТИМЛИД ИЛИ РАЗАРАБОТЧИК) БЕРЕТ ПРОЕКТ (обратно покинутый)
  // ВОЗВРАЩАЕТ ГОЛОС
  // в проекте не учавствует
  // ============================================
  takeProjectByInitator = async (data: { projectId: string }) => {
    return this.baseApi.request(
      `/api/votes/take_by_initiator/${data.projectId}`,
      {
        method: "POST",
      },
    );
  };

  // ============================================
  // 12. ИНЦИАТОР(ТИМЛИД ИЛИ РАЗАРАБОТЧИК) ПОКИДАЕТ ПРОЕКТ
  //  ИНЦИАТОР СНИМАЕТ СВОЙ ГОЛОС С ПРОЕКТА (votes), но остается как ИНЦИАТОР проека
  // в проекте не учавствует
  // ============================================
  leaveProjectByInitator = async (data: {
    projectId: string;
    reason?: string;
  }) => {
    return this.baseApi.request(
      `/api/votes/leave_by_initiator/${data.projectId}`,
      {
        method: "POST",
        body: JSON.stringify({ reason: data.reason }),
      },
    );
  };

  giveVote = async (data: { projectId: string }) => {
    return this.baseApi.request(`/api/votes/vote/${data.projectId}`, {
      method: "POST",
    });
  };

  removeVote = async (data: { projectId: string }) => {
    return this.baseApi.request(`/api/votes/vote/${data.projectId}`, {
      method: "DELETE",
    });
  };

  launchProjectFromVote = async (data: LaunchProject) => {
    return this.baseApi.request(
      `/api/votes/launch_project/${data.votingProjectId}`,
      {
        method: "POST",
        body: JSON.stringify({
          projectUrl: data.projectUrl,
          acceptedDeveloperIds: data.acceptedDeveloperIds,
          rejectedDeveloperIds: data.rejectedDeveloperIds,
        }),
      },
    );
  };

  restoreProjectFromArchive = async (data: {projectId:string}) => {
    return this.baseApi.request(`/api/votes/restore/${data.projectId}`, {
      method: "POST",
    });
  };
}

export const projectVoteApi = new ProjectVoteApi();

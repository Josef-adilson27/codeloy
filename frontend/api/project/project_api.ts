import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  TeamleadProjectsDetails,
  User,
} from "../auth/types";
import { baseApi } from "../base_api/base_api";
import { NotificationResponce } from "../notification/types";

import {
  CreatePersonalProject,
  UserProjectResponse,
  DeveloperRating,
  GetFilteredProjects,
  Link,
  PersonalProjectResponse,
  Project,
  ProjectCreate,
  ProjectStatusChange,
  ProjectUpdate,
  UpdatePersonalProject,
} from "./types";

class Project_api {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  createProject = async (data: ProjectCreate): Promise<Project> => {
    return this.baseApi.request("/api/projects/create_project", {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  teamleadSetRatingForDeveloper = async (data: DeveloperRating) => {
    return this.baseApi.request(
      `/api/projects/teamlead_set_rating_for_developer`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      },
    );
  };

  updateProject = async (
    data: ProjectUpdate,
    projectId: string,
  ): Promise<Project> => {
    return this.baseApi.request(`/api/projects/update_project/${projectId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  };

  changeProjectsStatus = async (
    data: ProjectStatusChange,
  ): Promise<Project> => {
    return this.baseApi.request("/api/projects/change_project_status", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  };

  getProjectsByFilters = async (
    filters?: GetFilteredProjects,
  ): Promise<{
    projects: Project[];
    users: User[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> => {
    return this.baseApi.request("/api/projects/get_projects_by_filters", {
      method: "POST",
      body: JSON.stringify(filters || {}),
    });
  };

  getProjectById = async (id: string): Promise<Project> => {
    return this.baseApi.request<Project>(`/api/projects/${id}`, {
      method: "GET",
    });
  };

  getDetailedProjectById = async (id: string): Promise<UserProjectResponse> => {
    return this.baseApi.request<UserProjectResponse>(
      `/api/projects/${id}/details`,
      {
        method: "GET",
      },
    );
  };

  getProjectJoinRequestsForTeamlead = (): Promise<NotificationResponce[]> => {
    return this.baseApi.request("/api/join_requests", {
      method: "GET",
    });
  };

  kickOutUserFromProject = async (data: {
    projectId: string;
    developerId: string;
    kickOutReason: string;
  }): Promise<{ projectId: string; kickOutReason: string }> => {
    return this.baseApi.request("/api/projects/kickout_user", {
      method: "DELETE",
      body: JSON.stringify(data),
    });
  };

  leaveProjectAsDeveloper = async (data: {
    projectId: string;
    leaveReason: string;
    newTeamleadId: string;
  }): Promise<{ projectId: string; leaveReason: string }> => {
    return this.baseApi.request("/api/projects/developer_leave", {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  leaveProjectAsTeamlead = async (data: {
    projectId: string;
    leaveReason: string;
    newTeamleadId: string;
  }): Promise<{ projectId: string; leaveReason: string }> => {
    return this.baseApi.request("/api/projects/teamlead_leave", {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  getCurrentUserProjects = (): Promise<{
    projects: Project[];
    detailedProjects:
      | DeveloperProjectsDetails
      | TeamleadProjectsDetails
      | MentorProjectsDetails;
  }> => {
    return this.baseApi.request("/api/projects/get_user_projects", {
      method: "GET",
    });
  };

  createLink = (data: {
    projectId: string;
    name: string;
    link: string;
  }): Promise<Link> => {
    return this.baseApi.request("/api/projects/create_project_link", {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  deleteLink = (id: string): Promise<{ message: string }> => {
    return this.baseApi.request(`/api/projects/delete_project_link/${id}`, {
      method: "DELETE",
    });
  };

  getPersonalProjects = (): Promise<PersonalProjectResponse[]> => {
    return this.baseApi.request(`/api/personal-project`, {
      method: "GET",
    });
  };

  getPersonalProjectsByUserId = (
    userId: string,
  ): Promise<PersonalProjectResponse[]> => {
    return this.baseApi.request(`/api/personal-project/user/${userId}`, {
      method: "GET",
    });
  };

  getPersonalProjectById = (
    id: string,
  ): Promise<{ project: PersonalProjectResponse }> => {
    return this.baseApi.request(`/api/personal-project/${id}`, {
      method: "GET",
    });
  };

  createPersonalProject = (
    data: CreatePersonalProject,
  ): Promise<{ data: PersonalProjectResponse[] }> => {
    return this.baseApi.request(`/api/personal-project`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };

  updatePersonalProject = ({
    id,
    data,
  }: {
    id: string;
    data: UpdatePersonalProject;
  }): Promise<PersonalProjectResponse> => {
    return this.baseApi.request(`/api/personal-project/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  };

  deletePersonalProject = (id: string): Promise<{ success: boolean }> => {
    return this.baseApi.request(`/api/personal-project/${id}`, {
      method: "DELETE",
    });
  };
}

export const projectsApi = new Project_api();

import { baseApi } from "../base_api/base_api";
import {
  CreatePersonalProjectDto,
  DeletePersonalProjectResponse,
  PersonalProjectResponse,
  UpdatePersonalProjectDto,
} from "./types";

class PersonalProjectsApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  getByUser = async (userId: string): Promise<PersonalProjectResponse[]> => {
    const res = await this.baseApi.request<PersonalProjectResponse[] | null>(
      `/api/personal-projects/user/${userId}`,
      { method: "GET" },
    );
    return res ?? [];
  };

  getById = async (id: string): Promise<PersonalProjectResponse> => {
    return this.baseApi.request<PersonalProjectResponse>(
      `/api/personal-projects/${id}`,
      { method: "GET" },
    );
  };

  create = async (
    data: CreatePersonalProjectDto,
  ): Promise<PersonalProjectResponse> => {
    return this.baseApi.request<PersonalProjectResponse>(
      `/api/personal-projects`,
      {
        method: "POST",
        body: JSON.stringify(data),
      },
    );
  };

  update = async (
    id: string,
    data: UpdatePersonalProjectDto,
  ): Promise<PersonalProjectResponse> => {
    return this.baseApi.request<PersonalProjectResponse>(
      `/api/personal-projects/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      },
    );
  };

  remove = async (id: string): Promise<DeletePersonalProjectResponse> => {
    return this.baseApi.request<DeletePersonalProjectResponse>(
      `/api/personal-projects/${id}`,
      { method: "DELETE" },
    );
  };
}

export const personalProjectsApi = new PersonalProjectsApi();

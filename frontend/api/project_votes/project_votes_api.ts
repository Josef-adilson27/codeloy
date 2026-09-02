import { baseApi } from "../base_api/base_api";
import { CreateProjectVouteDto } from "./dto/create-vote.dto";
import { PickProjectVouteDto } from "./dto/pick-vote.dto";
import { UpdateProjectVouteDto } from "./dto/update-vote.dto";
import { VoteListResponseDto, VoteResponseDto } from "./types";

class ProjectVoteApi {
  private readonly baseApi: typeof baseApi;

  constructor() {
    this.baseApi = baseApi;
  }

  // ============================================
  // 1. ПОЛУЧИТЬ ВСЕ ЗАЯВКИ
  // ============================================
  async getAllBounties(): Promise<VoteResponseDto> {
    return this.baseApi.request<VoteResponseDto>(`/api/bounties`, {
      method: "GET",
    });
  }


  // ============================================
  // 5. СОЗДАТЬ ЗАЯВКУ
  // ============================================
  async createBounty(data: CreateProjectVouteDto): Promise<VoteListResponseDto> {
    return this.baseApi.request<VoteListResponseDto>(`/api/bounties`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // ============================================
  // 6. ОБНОВИТЬ ЗАЯВКУ
  // ============================================
  async updateBounty(
    id: string,
    data: UpdateProjectVouteDto,
  ): Promise<VoteListResponseDto> {
    return this.baseApi.request<VoteListResponseDto>(`/api/bounties/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  // ============================================
  // 7. УДАЛИТЬ ЗАЯВКУ
  // ============================================
  async deleteBounty(id: string): Promise<{ success: boolean }> {
    return this.baseApi.request<{ success: boolean }>(`/api/bounties/${id}`, {
      method: "DELETE",
    });
  }

  // ============================================
  // 8. ПРОГОЛОСОВАТЬ ЗА ЗАЯВКУ 
  // ============================================
  async voteBounty(id: string): Promise<{ voted: boolean }> {
    return this.baseApi.request<{ voted: boolean }>(
      `/api/bounties/${id}/vote`,
      {
        method: "POST",
      },
    );
  }

  // ============================================
  // 9. ВЫБРАТЬ ЗАЯВКУ (для тимлида)
  // ============================================
  async pickBounty(
    id: string,
    data: PickProjectVouteDto,
  ): Promise<{ projectId: string; participantsCount: number }> {
    return this.baseApi.request<{
      projectId: string;
      participantsCount: number;
    }>(`/api/bounties/${id}/pick`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

}

export const projectVoteApi = new ProjectVoteApi();
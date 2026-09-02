import { User } from "@/types/project";

export class Administration{

   async getAllUsersAdmin(): Promise<User[]> {
    // TODO: реализовать (только для админов)
    throw new Error("Not implemented");
  }

  async blockUser(userId: string): Promise<void> {
    // TODO: реализовать (только для админов)
    throw new Error("Not implemented");
  }

  async unblockUser(userId: string): Promise<void> {
    // TODO: реализовать (только для админов)
    throw new Error("Not implemented");
  }

  async verifyMentor(userId: string): Promise<void> {
    // TODO: реализовать (только для админов)
    throw new Error("Not implemented");
  }

  async changeUserRole(
    userId: string,
    newRole: "developer" | "teamlead" | "mentor",
  ): Promise<void> {
    // TODO: реализовать (только для админов)
    throw new Error("Not implemented");
  }

  async getUserReport(userId: string): Promise<UserReport> {
    // TODO: реализовать (только для админов)
    throw new Error("Not implemented");
  }
}
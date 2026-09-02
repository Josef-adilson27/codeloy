import { User } from "@/app/types";

export class UserFolling{
    
      async followUser(userId: string): Promise<void> {
        // TODO: реализовать
        throw new Error("Not implemented");
      }
    
      async unfollowUser(userId: string): Promise<void> {
        // TODO: реализовать
        throw new Error("Not implemented");
      }
    
      async getFollowers(userId: string): Promise<User[]> {
        // TODO: реализовать
        throw new Error("Not implemented");
      }
    
      async getFollowing(userId: string): Promise<User[]> {
        // TODO: реализовать
        throw new Error("Not implemented");
      }
    
      async getUserNetwork(userId: string): Promise<User> {
        // TODO: реализовать
        throw new Error("Not implemented");
      }
}
import { User } from "@/api/auth/types";

export type JoinRequestResponce = {
  id: string;
  message: string;
  projectId: string;
  projectName: string;
  receiverId: string;
  receiverName: string;
  requestDeveloperId: string;
  requestDeveloperLevel: string;
  requestDeveloperName: string;
  requestDeveloperPosition: string;
  status: "PENDING" | "REJECTED" | "ACCEPTED";
  sender: User;
  receiver:User
};
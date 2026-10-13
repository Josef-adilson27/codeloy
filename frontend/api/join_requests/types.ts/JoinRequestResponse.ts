import { User } from "@/api/auth/types";
import { UserPosition } from "@/api/join_invitations/types";
import { Project } from "@/api/project/types";

export type JoinRequestResponce = {
  id: string;
  projectName: string;
  projectId: string;
  message: string| null;
  status: string;
  senderDeveloperPosition: UserPosition;
  project: Project;

  senderId: string; // Кто отправил запрос
  receiverId: string; // Кому пришел запрос
  sender: User;
  receiver: User;
};
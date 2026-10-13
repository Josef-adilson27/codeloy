import { Project, User, UserPosition } from '@prisma/client';

export class JoinRequestResponseDto {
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
}

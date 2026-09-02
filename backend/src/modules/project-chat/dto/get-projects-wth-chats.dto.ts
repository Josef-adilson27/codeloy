
export class ProjectWithChatDto {
  id: string;
  name: string;
  description: string;
  status: string;
  participantsCount: number;
  maxParticipants: number;
  chat: {
    lastMessage: string | null;
    lastMessageTime: string | null;
  };
}
import { DirectMessageUserDto } from "./direct-message-response.dto";

export class DirectConversationDto {
  peer: DirectMessageUserDto & { isOnline: boolean };
  lastMessage: string | null;
  lastMessageTime: string | null;
  unreadCount: number;
}

export type ChatUser = {
  id: string;
  name: string;
  avatar: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount?: number;
  isOnline: boolean;
  isTyping?: boolean;
  role: 'developer' | 'teamlead' | 'mentor';
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
  isOwn: boolean;
};
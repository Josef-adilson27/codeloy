export class ResponceNotificationDto {
  id: string;
  receiverId: string; // Кому пришло уведомление
  senderId: string; // Кто отправил уведомление
  sender: {
    id: string;
    avatar: string;
    name: string;
    role: string;
  };
  receiver: {
    id: string;
    avatar: string;
    name: string;
    role: string;
  };
  type: string;
  category: string;
  priority: string;
  message: string;
  createdAt: Date;
}
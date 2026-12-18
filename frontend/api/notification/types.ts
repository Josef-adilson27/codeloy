
export type NotificationCategory =
  | "PROJECT"
  | "TASK"
  | "REVIEW"
  | "MENTOR"
  | "SOCIAL"
  | "SYSTEM"
  | "ACHIEVEMENT";

export type NotificationStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "CANCELLED";

export type NotificationPriority = "HIGH" | "MEDIUM" | "LOW";

export type typeOfNotification =
  // Проектные
  | "PROJECT_JOIN_REQUEST"
  | "PROJECT_JOIN_RESPONCE"
  | "PROJECT_JOIN_ACCEPTED"
  | "PROJECT_JOIN_REJECTED"
  | "PROJECT_MEMBER_ADDED"
  | "PROJECT_MEMBER_LEFT"
  | "PROJECT_MEMBER_KICKED"
  | "PROJECT_COMPLETED"
  | "PROJECT_PAUSED"
  | "PROJECT_ACTIVATED"
  // Задачные
  | "TASK_ASSIGNED"
  | "TASK_UPDATED"
  | "TASK_COMPLETED"
  | "TASK_OVERDUE"
  | "TASK_REVIEW_REQUESTED"
  // Код-ревью
  | "PR_CREATED"
  | "PR_APPROVED"
  | "PR_CHANGES_REQUESTED"
  | "PR_MERGED"
  | "PR_COMMENT"
  // Менторские
  | "MENTOR_ASSIGNED"
  | "MENTOR_QUESTION"
  | "MENTOR_REVIEW_REQUESTED"
  | "MENTOR_FEEDBACK"
  // Социальные
  | "MENTION"
  | "COMMENT"
  | "REPLY"
  | "FOLLOW"
  // Системные
  | "WELCOME"
  | "ACHIEVEMENT"
  | "ANNOUNCEMENT"
  // Командные групповые чаты
  | "COMMAND_CHAT_INVITE"
  | "COMMAND_CHAT_INVITE_ACCEPTED"
  | "COMMAND_CHAT_INVITE_REJECTED"
  // Команды
  | "TEAM_INVITE"
  | "TEAM_INVITE_ACCEPTED"
  | "TEAM_INVITE_REJECTED"
  | "TEAM_MEMBER_KICKED"
  | "TEAM_MEMBER_LEFT";

export type NotificationResponce =  {
  id: string;
  url:string;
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


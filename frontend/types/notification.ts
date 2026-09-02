
// export type NotificationCategory =
//   | "PROJECT"
//   | "TASK"
//   | "REVIEW"
//   | "MENTOR"
//   | "SOCIAL"
//   | "SYSTEM"
//   | "ACHIEVEMENT";

// export type NotificationStatus =
//   | "PENDING"
//   | "ACCEPTED"
//   | "REJECTED"
//   | "CANCELLED";

// export type NotificationPriority = "HIGH" | "MEDIUM" | "LOW";

// export type typeOfNotification =
//   // Проектные
//   | "PROJECT_JOIN_REQUEST"
//   | "PROJECT_JOIN_RESPONCE"
//   | "PROJECT_JOIN_ACCEPTED"
//   | "PROJECT_JOIN_REJECTED"
//   | "PROJECT_MEMBER_ADDED"
//   | "PROJECT_MEMBER_LEFT"
//   | "PROJECT_MEMBER_KICKED"
//   | "PROJECT_COMPLETED"
//   | "PROJECT_PAUSED"
//   | "PROJECT_ACTIVATED"
//   // Задачные
//   | "TASK_ASSIGNED"
//   | "TASK_UPDATED"
//   | "TASK_COMPLETED"
//   | "TASK_OVERDUE"
//   | "TASK_REVIEW_REQUESTED"
//   // Код-ревью
//   | "PR_CREATED"
//   | "PR_APPROVED"
//   | "PR_CHANGES_REQUESTED"
//   | "PR_MERGED"
//   | "PR_COMMENT"
//   // Менторские
//   | "MENTOR_ASSIGNED"
//   | "MENTOR_QUESTION"
//   | "MENTOR_REVIEW_REQUESTED"
//   | "MENTOR_FEEDBACK"
//   // Социальные
//   | "MENTION"
//   | "COMMENT"
//   | "REPLY"
//   | "FOLLOW"
//   // Системные
//   | "WELCOME"
//   | "ACHIEVEMENT"
//   | "ANNOUNCEMENT";


// export type NotificationType = {
//   id: string;
//   createdAt: Date;
//   type: typeOfNotification;
//   message: string;
//   projectId: string;
//   priority:string;
//   status: string; // можно заменить на JoinRequestStatus, если нужно
//   updatedAt: Date;
//   isRead:false;
//   user: User;
//   userId: string;
// };

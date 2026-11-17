export interface CommentUser {
  id: string;
  name: string;
  avatar: string | null;
}

// Общая форма комментария. Бэкенд-типы приводятся к ней (у голосований
// авторство лежит в userId, у задач в authorId)
export interface CommentNode {
  id: string;
  authorId: string;
  text: string;
  createdAt: string;
  updatedAt?: string;
  parentId: string | null;
  user: CommentUser;
  replyTo?: { commentId: string; userId: string; userName: string };
  isUnread?: boolean;
  replies: CommentNode[];

}

export type ComposerMode =
  | { type: "reply"; comment: CommentNode }
  | { type: "edit"; comment: CommentNode }
  | null;

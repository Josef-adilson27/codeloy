 export type TaskProjectComment  = {
  id: string;
  authorId: string;
  text: string;
  createdAt: string;
  parentId: string | null;
  user: { id: string; name: string; avatar: string };
  replies: TaskProjectComment[];
  replyTo?: { commentId: string; userId: string; userName: string };
}
 export type VotingProjectComment  = {
  id: string;
  userId: string;
  text: string;
  createdAt: string;
  parentId: string | null;
  user: { id: string; name: string; avatar: string };
   updatedAt?: string;
  replies: VotingProjectComment[];
  replyTo?: { commentId: string; userId: string; userName: string };
}
import { User } from "@/types/user";

export type AuthorDto = Pick<User, "id" | "avatar" | "role" | "name">;

export type ParticipantDto = Pick<User, "id" | "avatar" | "role" | "name">;

export type VouteResponseDto = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  votes: number;
  status: "OPEN" | "PICKED" | "CLOSED";
  author: Pick<User, "id" | "avatar" | "role" | "name">;
  participants: ParticipantDto[];
  votersCount: number;
  isVotedByCurrentUser?: boolean;
  createdAt: Date;
  updatedAt: Date;
};

// export type VoteResponseDto = {
//   bounties: VouteResponseDto[];
//   total: number;
//   stats: {
//     open: number;
//     picked: number;
//     totalVotes: number;
//     totalParticipants: number;
//   };
// };

// export type VoteStatsDto = {
//   total: number;
//   open: number;
//   picked: number;
//   closed: number;
//   totalVotes: number;
//   totalParticipants: number;
//   hotCount: number; // заявки с >= 3 голосов
// }

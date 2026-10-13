import { UserLevel, UserRole } from "../auth/types";
import { UserPosition } from "../project/types";


export type CreateInvitation = {
  receiverId: string;
  projectId: string;
  position: UserPosition;
  level: UserLevel;
};

export type InvitationResponse = {
  id:string;
  senderId: string;
  receiverId: string;
  projectId: string;
  message: string | null;
  status: JoinRequestStatus;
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
  project: {
    id: string;
    name: string;
  };
}

type JoinRequestStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "CANCELLED";

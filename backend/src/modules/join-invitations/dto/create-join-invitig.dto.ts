import { UserLevel, UserPosition } from "@prisma/client";


export class CreateJoinInvitigDto   {
  receiverId: string;
  projectId: string;
  position: UserPosition;
  level: UserLevel;
};

import { UserPosition } from "@prisma/client";
import { Level } from "../../project/dto/create-project.dto";

export class CreateJoinInvitigDto   {
  receiverId: string;
  projectId: string;
  position: UserPosition;
  level: Level;
};

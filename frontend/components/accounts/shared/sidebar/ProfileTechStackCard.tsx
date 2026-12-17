"use client";
import { User } from "@/api/auth/types";

import { normalizeStringList } from "../utils";

import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";

interface ProfileTechStackCardProps {
  user: User;
}

export const ProfileTechStackCard = ({ user }: ProfileTechStackCardProps) => {
  const techList = normalizeStringList(user.techStack);

  if(techList.length===0 ) return null
  return (
    <div className="space-y-4 h-70">
      <div className=" space-y-3 flex flex-col h-full">
        <CardTechStackList
          size={30}
          className="w-full flex items-start flex-wrap  h-full overflow-y-auto card-primary"
          maxVisible={100}
          techStack={techList}
        />
      </div>
    </div>
  );
};

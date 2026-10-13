import { User } from "@/api/auth/types";
import { VoteAuthor, VotingProject } from "@/api/project_votes_api/types/types";
import UserProfileLink from "@/components/common/UserProfileLink";
import Image from "next/image";
import { FiClock, FiTrendingUp, FiUsers } from "react-icons/fi";

export const AuthorInfo = ({
  votingProject,
  initiator,
  getTimeAgo,
}: {
  votingProject: VotingProject;
  initiator: VoteAuthor | undefined;
  getTimeAgo: (date: string) => string;
}) => {

  if(!initiator){
    return null
  }
  return (
    <div className="flex items-center gap-3">
      <UserProfileLink userId={initiator.id} >

      <Image
        width={50}
        height={50}
        src={initiator.avatar}
        alt={"Инициатор"}
        className="w-10 h-10 rounded-full object-cover border-2 border-gray-600"
        unoptimized
      />
      </UserProfileLink>
      <div>
        <div className="flex items-center flex-wrap gap-2">
          <h3 className="text-white font-semibold text-lg">
            {votingProject.title}
          </h3>
        </div>
        <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <FiUsers className="w-3.5 h-3.5" />
     
               `Инициатор: ${initiator.name ?? "—"}`
      
          </span>
          <span className="flex items-center gap-1">
            <FiClock className="w-3.5 h-3.5" />
            {getTimeAgo(votingProject.createdAt)}
          </span>
          <span className="flex items-center gap-1">
            <FiTrendingUp className="w-3.5 h-3.5" />
            {votingProject.votesList.length} голосов
          </span>
        </div>
      </div>
    </div>
  );
};

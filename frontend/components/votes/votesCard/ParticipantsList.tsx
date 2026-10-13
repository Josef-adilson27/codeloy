import { Votes } from "@/api/project_votes_api/types/types";
import UserProfileLink from "@/components/common/UserProfileLink";
import Image from "next/image";
import { FiUserPlus } from "react-icons/fi";

export const ParticipantsList = ({
  displayParticipants,
}: {
  displayParticipants: Votes[];
}) => {

  return (
    <div className="mt-4 pt-3 border-t border-gray-700/30">
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 flex items-center gap-1">
          <FiUserPlus className="w-3.5 h-3.5" />
          {displayParticipants.length} участников готовы
        </span>
      </div>

      <div className="gap-1.5 mt-2 flex">
        {displayParticipants.map((element, idx) => {
          return (
            <div key={idx} className=" flex gap-3">
              <UserProfileLink userId={element.userId}>
                <Image
                  width={50}
                  height={50}
                  className="rounded-full border hover:scale-110 transition-all border-gray-700/30"
                  alt="avatar"
                  unoptimized
                  src={element.user.avatar}
                ></Image>
              </UserProfileLink>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 mt-2">
        <span className="text-[10px] text-emerald-400/70 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          готовы участвовать
        </span>
      </div>
    </div>
  );
};
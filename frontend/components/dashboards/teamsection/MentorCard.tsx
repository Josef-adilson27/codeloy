import { ProjectParticipant } from "@/types/project";
import { User } from "@/types/user";

import Image from "next/image";
import { FiStar } from "react-icons/fi";

function MentorCard({ member }: { member: ProjectParticipant}) {
  return (
    <div className="flex items-center justify-between p-3 bg-emerald-600/5 rounded-lg border border-emerald-500/10  transition-colors">
      <div className="flex items-center gap-3">
        {/* Аватар */}
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-emerald-600/20 flex items-center justify-center overflow-hidden">
            <Image
              className="w-full h-full object-cover"
              alt={member.user.name}
              width={36}
              height={36}
              src={member.user.avatar}
              unoptimized
            />
          </div>
        </div>

        {/* Информация */}
        <div>
          <p className="text-sm font-medium text-white">{member.user.name}</p>
          <div className="flex items-center gap-0.5 mt-0.5">
            <FiStar className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs text-gray-400">{member.user.rating}</span>
          </div>
        </div>
      </div>

      <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
        Наставник
      </span>
    </div>
  );
}


export default MentorCard;

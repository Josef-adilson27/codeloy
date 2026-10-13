import { User } from "@/api/auth/types";
import { getRoleText } from "@/helpers/helpers";

import Image from "next/image";
import Link from "next/link";
import { FiStar } from "react-icons/fi";

export function DeveloperCard({ member }: { member: User }) {
  return (
    <Link href={`/profile/search/user/${member.id}`}>
      <div className="p-4 flex flex-col items-center gap-2 transition-transform duration-300 ease-in-out cursor-pointer hover:scale-103 ">
        {/* Аватар */}
        <div className="w-30 h-30 rounded-full border-2 border-solid border-gray-800 flex items-center justify-center overflow-hidden flex-shrink-0">
          <Image
            className="w-full h-full object-cover"
            alt={member.name}
            width={38}
            height={38}
            src={member.avatar}
            unoptimized
          />
        </div>

        {/* Информация */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm font-medium text-white">{member.name}</p>
          <div className="flex items-center justify-center gap-1">
            <FiStar className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs text-gray-400">{member.rating}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400">{getRoleText(member.role)}</p>
      </div>
    </Link>
  );
}

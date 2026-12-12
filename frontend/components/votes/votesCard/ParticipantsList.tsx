"use client";

import Image from "next/image";
import Link from "next/link";
import { FiUsers } from "react-icons/fi";
import type { Votes } from "@/api/project-votes_api/types";
import { pluralizeRu } from "../constants";

interface ParticipantsListProps {
  displayParticipants: Votes[];
  votesCount: number;
}

const MAX_VISIBLE_AVATARS = 6;

export const ParticipantsList = ({
  displayParticipants,
  votesCount,
}: ParticipantsListProps) => {
  const visible = displayParticipants.slice(0, MAX_VISIBLE_AVATARS);
  const overflowCount = Math.max(0, votesCount - visible.length);

  if (votesCount === 0 && visible.length === 0) {
    return (
      <div className="flex items-center gap-1.5 text-xs text-gray-500 min-w-0">
        <FiUsers className="w-3.5 h-3.5 shrink-0" />
        <span className="truncate">Голосов пока нет</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 min-w-0">
      {visible.length > 0 && (
        <div className="flex items-center -space-x-2 shrink-0">
          {visible.map((participant) => {
            const name = participant.user?.name || "Участник";
            return (
              <Link
                key={participant.userId}
                href={`/profile/search/user/${participant.userId}`}
                title={name}
                className="w-7 h-7 rounded-full overflow-hidden bg-gray-800 border-2 border-[var(--card-primary)] hover:border-blue-400/60 hover:z-10 transition flex items-center justify-center shrink-0"
              >
                {participant.user?.avatar ? (
                  <Image
                    width={28}
                    height={28}
                    src={participant.user.avatar}
                    alt={name}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="text-[10px] font-semibold text-gray-300">
                    {(name[0] || "U").toUpperCase()}
                  </span>
                )}
              </Link>
            );
          })}
          {overflowCount > 0 && (
            <span className="w-7 h-7 rounded-full bg-white/[0.06] border-2 border-[var(--card-primary)] text-[10px] font-medium text-gray-300 flex items-center justify-center tabular-nums">
              +{overflowCount}
            </span>
          )}
        </div>
      )}

      <span className="text-xs text-gray-400 tabular-nums truncate">
        {votesCount}{" "}
        {pluralizeRu(votesCount, ["участник", "участника", "участников"])}
      </span>
    </div>
  );
};
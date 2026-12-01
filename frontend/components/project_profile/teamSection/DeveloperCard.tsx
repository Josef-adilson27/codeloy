"use client";

import { useState } from "react";
import Link from "next/link";
import { FiStar } from "react-icons/fi";
import { ProjectParticipant } from "@/api/project/types";
import { getRoleText } from "@/helpers/helpers";
import {
  LEVEL_LABELS,
  POSITION_LABELS,
} from "@/components/project_create/requireRolesCreate/constants";

const getInitials = (name?: string | null) => {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
};

export function DeveloperCard({
  participant,
}: {
  participant: ProjectParticipant;
}) {
  const [imgError, setImgError] = useState(false);
  const member = participant.user;

  const roleText = getRoleText(participant.role ?? member.role);
  const positionText = participant.position
    ? POSITION_LABELS[participant.position] ?? participant.position
    : null;
  const levelText =
    participant.level && participant.level in LEVEL_LABELS
      ? LEVEL_LABELS[participant.level as keyof typeof LEVEL_LABELS]
      : null;

  const showPosition =
    positionText &&
    !(participant.role === "TEAMLEAD" && participant.position === "TEAM_LEAD");

  return (
    <Link
      href={`/profile/search/user/${member.id}`}
      className="card-primary p-4 flex items-center gap-3.5 hover:border-gray-700 transition-colors group"
    >
      <div className="w-12 h-12 rounded-full border border-gray-700 bg-gray-800/80 flex items-center justify-center overflow-hidden shrink-0">
        {member.avatar && !imgError ? (
          <img
            src={member.avatar}
            alt={member.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-sm font-semibold text-gray-300">
            {getInitials(member.name)}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-white truncate group-hover:text-blue-400 transition-colors">
            {member.name}
          </p>
          {typeof member.rating === "number" && (
            <span className="inline-flex items-center gap-1 text-xs text-gray-300 shrink-0 tabular-nums">
              <FiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              {member.rating.toFixed(1)}
            </span>
          )}
        </div>

        <p className="text-xs text-gray-400 truncate">
          {roleText}
          {showPosition ? ` · ${positionText}` : ""}
          {levelText ? ` · ${levelText}` : ""}
        </p>
      </div>
    </Link>
  );
}

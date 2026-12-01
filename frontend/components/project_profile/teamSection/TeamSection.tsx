"use client";

import { ProjectParticipant } from "@/api/project/types";
import { EmptyState } from "./EmptyState";
import { DeveloperCard } from "./DeveloperCard";

const ROLE_PRIORITY: Record<string, number> = {
  TEAMLEAD: 0,
  MENTOR: 1,
  DEVELOPER: 2,
};

interface TeamSectionProps {
  participants: ProjectParticipant[];
}

export function TeamSection({ participants }: TeamSectionProps) {
  const activeParticipants = [...participants]
    .filter((p) => (!p.status || p.status === "ACTIVE") && Boolean(p.user))
    .sort((a, b) => {
      const pa = ROLE_PRIORITY[a.role] ?? 99;
      const pb = ROLE_PRIORITY[b.role] ?? 99;
      return pa - pb;
    });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-white">
            Команда проекта
          </h2>
          <p className="text-xs text-gray-400 mt-0.5 tabular-nums">
            Активных участников: {activeParticipants.length}
          </p>
        </div>
      </div>

      {activeParticipants.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeParticipants.map((participant) => (
            <DeveloperCard key={participant.id} participant={participant} />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}

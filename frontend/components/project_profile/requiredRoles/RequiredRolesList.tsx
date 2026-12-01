"use client";

import { useMemo, useState } from "react";
import { FiUsers } from "react-icons/fi";
import { UserRole } from "@/api/auth/types";
import {
  DeveloperRoleReqiuredForProject,
  ProjectStatus,
} from "@/api/project/types";
import { RoleCard } from "./RoleCard";

interface ProjectRolesViewProps {
  projectId: string;
  requirements: DeveloperRoleReqiuredForProject[];
  projectStatus: ProjectStatus;
  isTeamlead: boolean;
  isParticipant: boolean;
  viewerRole?: UserRole;
}

export const ProjectRolesView = ({
  projectId,
  requirements,
  projectStatus,
  isTeamlead,
  isParticipant,
  viewerRole,
}: ProjectRolesViewProps) => {
  const [filter, setFilter] = useState<"all" | "open" | "filled">("all");

  const stats = useMemo(() => {
    const totalSeats = requirements.reduce((sum, r) => sum + Math.max(0, r.count), 0);
    const filledSeats = requirements.reduce(
      (sum, r) => sum + Math.min(Math.max(0, r.filledCount), Math.max(0, r.count)),
      0,
    );
    const openSeats = Math.max(0, totalSeats - filledSeats);
    const openRoles = requirements.filter((r) => r.filledCount < r.count).length;
    const filledRoles = requirements.length - openRoles;
    return { totalSeats, filledSeats, openSeats, openRoles, filledRoles };
  }, [requirements]);

  const filteredRequirements = useMemo(() => {
    if (filter === "open") {
      return requirements.filter((r) => r.filledCount < r.count);
    }
    if (filter === "filled") {
      return requirements.filter((r) => r.filledCount >= r.count);
    }
    return requirements;
  }, [requirements, filter]);

  if (!requirements || requirements.length === 0) {
    return (
      <section className="card-primary p-8 text-center space-y-2">
        <FiUsers className="w-9 h-9 text-gray-600 mx-auto" />
        <h2 className="text-base font-semibold text-white">
          Требуемые роли не указаны
        </h2>
        <p className="text-xs sm:text-sm text-gray-500">
          Тимлид пока не добавил открытые вакансии в этот проект.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-white">
            Открытые роли
          </h2>
          <p className="text-xs text-gray-400 mt-0.5 tabular-nums">
            Открыто мест: {stats.openSeats} из {stats.totalSeats} · Ролей:{" "}
            {requirements.length}
          </p>
        </div>

        {stats.openRoles > 0 && stats.filledRoles > 0 && (
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-gray-900/70 border border-gray-800">
            {[
              { id: "all", label: `Все (${requirements.length})` },
              { id: "open", label: `Открытые (${stats.openRoles})` },
              { id: "filled", label: `Закрытые (${stats.filledRoles})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                  filter === tab.id
                    ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    : "text-gray-400 hover:text-white border border-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {filteredRequirements.length === 0 ? (
        <div className="card-primary p-8 text-center text-sm text-gray-400">
          {filter === "open"
            ? "Все позиции в проекте уже укомплектованы."
            : "Закрытых позиций пока нет."}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRequirements.map((requiredRole, index) => (
            <RoleCard
              key={requiredRole.id || `${requiredRole.position}-${index}`}
              projectId={projectId}
              requiredRole={requiredRole}
              projectStatus={projectStatus}
              isTeamlead={isTeamlead}
              isParticipant={isParticipant}
              viewerRole={viewerRole}
            />
          ))}
        </div>
      )}
    </section>
  );
};

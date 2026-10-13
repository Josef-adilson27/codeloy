"use client";
import React from "react";
import { ProjectStats } from "./ProjectStats";
import { ProjectHeader } from "./ProjectHeader";
import { TechnologiesList } from "@/components/ui/TechnologiesList";
import { TeamSection } from "./teamSection/TeamSection";
import { ProjectRolesView } from "./requiredRoles/RequiredRolesList";
import { PriojectDescription } from "./Description";
import { Project, ProjectParticipant } from "@/api/project/types";

export const SearchingProjectContainer = ({
  project,
  participants,
}: {
  project: Project;
  participants: ProjectParticipant[];
}) => {
  const teamlead = participants.filter((p) => p.role == "TEAMLEAD")[0];
  return (
    <div className="">
      <div className="space-y-6">
        {/* Основная карточка проекта */}

        <ProjectHeader
          name={project.name}
          status={project.status}
          level={project.level}
          isActive={project.status === "ACTIVE"}
          teamlead={teamlead}
        />

        <div className="py-6 max-sm:p-2 space-y-8">
          <ProjectStats project={project} />
          <TechnologiesList techStack={project.techStack} />
          <PriojectDescription />

          <TeamSection />
          <ProjectRolesView
            teamledId={project.teamleadCreatorId}
            requirements={project.requiredRoles}
          />
        </div>
      </div>
    </div>
  );
};

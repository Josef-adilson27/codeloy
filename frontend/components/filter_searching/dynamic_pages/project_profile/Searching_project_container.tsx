"use client";
import React, { useState } from "react";
import { ProjectStats } from "./ProjectStats";
import { ProjectHeader } from "./ProjectHeader";

import { TechnologiesList } from "@/components/ui/TechnologiesList";
import { TeamSection } from "./teamSection/TeamSection";

import {} from "@/api/project/project.hooks";

import { useCreateProjectJoinRequest } from "@/api/join_requests/requests.hooks";

import { ProjectRolesView } from "./requiredRoles/RequiredRolesList";
import {
  DeveloperRequirement,
  DeveloperRequirementsBlock,
} from "./reqiurements/DeveloperRequirementsBlock";
import { ProjectRoleView } from "./mock";
import { AboutSection } from "../../../userAccount/profiles/AboutSection";
import { PriojectDescription } from "./Description";
import { Project, ProjectParticipant } from "@/api/project/types";


export const SearchingProjectContainer = ({
  project,
}: {
  project: Project;
  participants: ProjectParticipant[];
}) => {



  return (
    <div className="">
      <div className="space-y-6">
        {/* Основная карточка проекта */}

        <ProjectHeader
          name={project.name}
          status={project.status}
          level={project.level}
          isActive={project.status === "ACTIVE"}
        />

        <div className="py-6 max-sm:p-2 space-y-8">
          <ProjectStats project={project} />
          <TechnologiesList techStack={project.techStack} />
          <PriojectDescription />

          <ProjectRolesView teamledId={project.teamleadCreatorId} requirements={project.requiredRoles} />

          <TeamSection />
        </div>
      </div>
    </div>
  );
};

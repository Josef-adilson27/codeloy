"use client";

import { TeamleadProjectsDetails } from "@/api/auth/types";
import { UserProjectsSection } from "../UserProjectsSection";



export const TeamleadProfileProjectsList = ({
  projects,
}: {
  projects: TeamleadProjectsDetails[];
}) => {
  return (
    <UserProjectsSection
      roleProjects={{ role: "TEAMLEAD", projects: projects ?? [] }}
    />
  );
};

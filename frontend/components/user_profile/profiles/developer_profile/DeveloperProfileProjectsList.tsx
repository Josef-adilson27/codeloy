"use client";

import { DeveloperProjectsDetails } from "@/api/auth/types";
import { UserProjectsSection } from "../UserProjectsSection";



interface DeveloperProfileProjectsListProps {
  projects: DeveloperProjectsDetails[];
}

export const DeveloperProfileProjectsList = ({
  projects,
}: DeveloperProfileProjectsListProps) => {
  return (
    <UserProjectsSection
      roleProjects={{ role: "DEVELOPER", projects: projects ?? [] }}
    />
  );
};

export default DeveloperProfileProjectsList;
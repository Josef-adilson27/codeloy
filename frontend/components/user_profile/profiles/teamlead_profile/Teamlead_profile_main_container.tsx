"use client";

import { TeamleadProjectsDetails, User } from "@/api/auth/types";
import { UserPublicProfileContainer } from "../UserPublicProfileContainer";

interface TeamleadProfileMainContainerProps {
  user: User;
  projectsDetails?: TeamleadProjectsDetails[];
}

export function TeamleadProfileMainContainer({
  user,
  projectsDetails,
}: TeamleadProfileMainContainerProps) {
  const details: TeamleadProjectsDetails[] =
    projectsDetails ?? user.teamleadProjectsDetails ?? [];

  return (
    <UserPublicProfileContainer
      user={user}
      roleProjects={{ role: "TEAMLEAD", projects: details }}
    />
  );
}

"use client";

import { DeveloperProjectsDetails, User } from "@/api/auth/types";
import { UserPublicProfileContainer } from "../UserPublicProfileContainer";

interface DeveloperProfileMainContainerProps {
  user: User;
  projectsDetails?: DeveloperProjectsDetails[];
}

const DeveloperProfileMainContainer = ({
  user,
  projectsDetails,
}: DeveloperProfileMainContainerProps) => {
  const details: DeveloperProjectsDetails[] =
    projectsDetails ?? user.developerProjectsDetails ?? [];

  return (
    <UserPublicProfileContainer
      user={user}
      roleProjects={{ role: "DEVELOPER", projects: details }}
    />
  );
};

export default DeveloperProfileMainContainer;
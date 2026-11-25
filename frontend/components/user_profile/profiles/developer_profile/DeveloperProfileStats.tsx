"use client";

import { DeveloperProjectsDetails, User } from "@/api/auth/types";
import { UserProfileStatsCard } from "../UserProfileStatsCard";

interface DeveloperProfileStatsProps {
  user: User;
  projects?: DeveloperProjectsDetails[];
}

const DeveloperProfileStats = ({
  user,
  projects,
}: DeveloperProfileStatsProps) => {
  const details = projects ?? user.developerProjectsDetails ?? [];
  return (
    <UserProfileStatsCard
      user={user}
      roleProjects={{ role: "DEVELOPER", projects: details }}
    />
  );
};

export default DeveloperProfileStats;
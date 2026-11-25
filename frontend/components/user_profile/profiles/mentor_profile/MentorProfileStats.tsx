 "use client";

import { MentorProjectsDetails, User } from "@/api/auth/types";
import { UserProfileStatsCard } from "../UserProfileStatsCard";

interface MentorProfileStatsProps {
  user: User;
  projects?: MentorProjectsDetails[];
}

export const MentorProfileStats = ({
  user,
  projects,
}: MentorProfileStatsProps) => {
  const details = projects ?? user.mentorProjectsDetails ?? [];
  return (
    <UserProfileStatsCard
      user={user}
      roleProjects={{ role: "MENTOR", projects: details }}
    />
  );
};
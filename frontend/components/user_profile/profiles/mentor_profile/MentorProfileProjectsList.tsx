"use client";

import { MentorProjectsDetails } from "@/api/auth/types";
import { UserProjectsSection } from "../UserProjectsCards";


export const MentorProfileProjectsList = ({
  projects,
}: {
  projects: MentorProjectsDetails[];
}) => {
  return (
    <UserProjectsSection
      roleProjects={{ role: "MENTOR", projects: projects ?? [] }}
    />
  );
};

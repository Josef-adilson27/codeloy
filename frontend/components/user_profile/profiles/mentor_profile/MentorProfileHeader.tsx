"use client";

import { User } from "@/api/auth/types";
import { extractRoleProjectsPayload } from "../types";
import { UserProfileSidebar } from "../UserProfileSidebar";

export const MentorProfileHeader = ({ user }: { user: User }) => {
  return (
    <UserProfileSidebar
      user={user}
      roleProjects={extractRoleProjectsPayload(user)}
    />
  );
};

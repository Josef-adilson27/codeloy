"use client";
import type { User } from "@/api/auth/types";
import { PersonalProjectsList } from "@/components/user_projects/personal_user_projects/PersonalProjectsList";

export const PersonalProjectsSection = ({ user }: { user?: User }) => {
  return <PersonalProjectsList user={user} />;
};

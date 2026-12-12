"use client";

import { User } from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { TeamProjectsList } from "./TeamProjectsList";

export const ProfileProjectsSection = ({ user }: { user?: User }) => {
  const { user: currentUser } = useAppUserData();

  const targetUser = user ?? currentUser;


  return (
    <div className="space-y-5">
      <TeamProjectsList user={targetUser} />
    </div>
  );
};

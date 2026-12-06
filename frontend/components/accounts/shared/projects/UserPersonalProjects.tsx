"use client";

import { User } from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { TeamProjectsList } from "./TeamProjectsList";
import { PersonalProjectsList } from "./CompletedProjectsSection";


export const ProfileProjectsSection = ({ user }: { user?: User }) => {
  const { user: currentUser } = useAppUserData();

  const targetUser = user ?? currentUser;
  const isOwn = targetUser.id === currentUser.id;

  return (
    <div className="space-y-5">
      <TeamProjectsList user={targetUser} />
      <PersonalProjectsList user={targetUser} isOwn={isOwn} />
    </div>
  );
};

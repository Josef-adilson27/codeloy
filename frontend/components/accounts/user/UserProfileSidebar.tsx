"use client";

import { User } from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useRoleProjects } from "@/hooks/useRoleProjects";
import { ProfileIdentityCard } from "../shared/sidebar/ProfileIdentityCard";
import { ProfileTechStackCard } from "../shared/sidebar/ProfileTechStackCard";
import { InviteUserButton } from "./InviteUserButton";

interface UserProfileSidebarProps {
  user: User;
  projectsCount?: number;
  articlesCount?: number;
  onArticlesClick?: () => void;
}

export const UserProfileSidebar = ({
  user,
  projectsCount: projectsCountProp,
  articlesCount,
  onArticlesClick,
}: UserProfileSidebarProps) => {
  const { detailedProjects } = useRoleProjects(user);
  const { user: currentUser } = useAppUserData();

  const projectsCount =
    projectsCountProp ??
    (user.completedProjectsCount ||
      detailedProjects.length ||
      user.projects?.length ||
      0);
  const resolvedArticlesCount = articlesCount ?? user.articlesCount ?? 0;

  const canInvite =
    currentUser?.role === "TEAMLEAD" &&
    currentUser?.id !== user.id &&
    user.role !== "ADMIN";

  return (
    <div className="space-y-4">
      <ProfileIdentityCard
        user={user}
        projectsCount={projectsCount}
        articlesCount={resolvedArticlesCount}
        onArticlesClick={onArticlesClick}
        showContactLinks
        bottomSlot={canInvite ? <InviteUserButton userId={user.id} /> : undefined}
      />
      {/* <ProfileTechStackCard user={user} showPlatformMeta /> */}
    </div>
  );
};

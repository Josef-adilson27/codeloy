"use client";
import {
  DeveloperProjectsDetails,
  TeamleadProjectsDetails,
  User,
} from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { LuFolderGit } from "react-icons/lu";
import { useRoleProjects } from "@/hooks/useRoleProjects";
import { usePagination } from "@/hooks/usePagination";
import { useEffect } from "react";
import { ProfileSection } from "../layout/ProfileSection";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { FiGitPullRequest } from "react-icons/fi";
import { DeveloperProjectDetailsCard } from "./cards/DeveloperProjectDetailsCard";
import { Pagination } from "@/components/ui/Pagination";

export const ProfileProjectsSection = ({ user }: { user?: User }) => {
  
  const { user: currentUser } = useAppUserData();
  const targetUser = user ?? currentUser;

  const { detailedProjects } = useRoleProjects(targetUser);

  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    usePagination({ initialLimit: 2 });

  useEffect(() => {
    setTotalItems(detailedProjects.length);
    resetPage();
  }, [detailedProjects.length, setTotalItems, resetPage]);

  const startIndex = (page - 1) * limit;
  const visibleProjects = detailedProjects.slice(
    startIndex,
    startIndex + limit,
  );

  return (
    <ProfileSection
      title="Командные проекты и история участия"
      subtitle="Проекты на платформе с метриками и итоговыми оценками после завершения"
      icon={LuFolderGit}
    >
      {detailedProjects.length === 0 ? (
        <ProfileEmptyState
          icon={FiGitPullRequest}
          title="Командных проектов пока нет"
        />
      ) : (
        <div className="space-y-3">
          <div className="space-y-3">
            {targetUser.role === "DEVELOPER" &&
              (visibleProjects as DeveloperProjectsDetails[]).map((item) => (
                <DeveloperProjectDetailsCard
                  key={item.id}
                  role="DEVELOPER"
                  item={item}
                />
              ))}

            {targetUser.role === "TEAMLEAD" &&
              (visibleProjects as TeamleadProjectsDetails[]).map((item) => (
                <DeveloperProjectDetailsCard key={item.id} role="TEAMLEAD" item={item} />
              ))}
          </div>

          {totalPages > 1 && (
            <div className="pt-2 flex justify-center">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={goToPage}
                disabled={false}
              />
            </div>
          )}
        </div>
      )}
    </ProfileSection>
  );
};

"use client";

import { useEffect } from "react";
import { FiGitPullRequest } from "react-icons/fi";
import { LuFolderGit } from "react-icons/lu";
import {
  DeveloperProjectsDetails,
  TeamleadProjectsDetails,
  User,
} from "@/api/auth/types";
import { Pagination } from "@/components/ui/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { useRoleProjects } from "@/hooks/useRoleProjects";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { ProfileSection } from "../layout/ProfileSection";
import { ProjectDetailsCard } from "./ProjectDetailsCard";

export const TeamProjectsList = ({ user }: { user: User }) => {
  const { detailedProjects } = useRoleProjects(user);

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
            {user.role === "DEVELOPER" &&
              (visibleProjects as DeveloperProjectsDetails[]).map((item) => (
                <ProjectDetailsCard
                  key={item.id}
                  role="DEVELOPER"
                  item={item}
                />
              ))}

            {user.role === "TEAMLEAD" &&
              (visibleProjects as TeamleadProjectsDetails[]).map((item) => (
                <ProjectDetailsCard key={item.id} role="TEAMLEAD" item={item} />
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

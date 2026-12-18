"use client";
import {
  DeveloperProjectsDetails,
  TeamleadProjectsDetails,
  User,
} from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { LuFolderGit } from "react-icons/lu";

import { usePagination } from "@/hooks/usePagination";
import { useEffect } from "react";
import { ProfileSection } from "../layout/ProfileSection";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { FiGitPullRequest } from "react-icons/fi";
import {
  ProjectDetailsCard,
} from "./cards/ProjectDetailsCard";
import { Pagination } from "@/components/ui/Pagination";
import { Project } from "@/api/project/types";
import { useGetUserProjects } from "@/api/project/project.hooks";

export const ProfileProjectsSection = ({ user }: { user?: User }) => {

  const { user: currentUser } = useAppUserData();
  const targetUser = user ?? currentUser;
  const { data } = useGetUserProjects(targetUser.id);
  const detailedProjects =  data?.projects || []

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
            {(visibleProjects as Project[]).map((project) => (
              <ProjectDetailsCard key={project.id} project={project} />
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

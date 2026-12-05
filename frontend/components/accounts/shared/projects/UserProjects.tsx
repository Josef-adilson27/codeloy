"use client";

import {
  DeveloperProjectsDetails,
  TeamleadProjectsDetails,
  User,
} from "@/api/auth/types";

import { ProfileSectionWrapper_shared } from "@/components/accounts/shared/ProfileSectionWrapper_shared";

import { Pagination } from "@/components/ui/Pagination";

import { useEffect, useMemo, useState } from "react";
import { FiGitPullRequest } from "react-icons/fi";
import { LuFolderGit } from "react-icons/lu";

import { usePagination } from "@/hooks/usePagination";

import { useRoleProjects } from "@/hooks/useRoleProjects";
import { DeveloperProjectDetailsCard } from "../userProjects/DeveloperProjectDetailsCard";
import { TeamleadProjectDetailsCard } from "../userProjects/TeamleadProjectDetailsCard";
import { SharedEmptyState } from "../SharedEmptyState";


export const UserProjects = ({ user }: { user: User }) => {
  const { detailedProjects } = useRoleProjects(user);

  const pagination = usePagination({ initialLimit: 2 });
  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    pagination;

  useEffect(() => {
    setTotalItems(detailedProjects.length);
    resetPage();
  }, [detailedProjects.length, setTotalItems, resetPage]);

  const startIndex = (page - 1) * limit;
  const totalCount = detailedProjects.length;

  return (
    <ProfileSectionWrapper_shared
      title="Командные проекты и история участия"
      subtitle="Проекты на платформе с метриками и итоговыми оценками после завершения"
      icon={LuFolderGit}
      headerAction={""}
    >
      {detailedProjects.length === 0 ? (
        <SharedEmptyState
          icon={FiGitPullRequest}
          title="Пока завершенных проектов нет"
          subTitle=""
        />
      ) : (
        <div className="space-y-3">
          <div className="space-y-3">
            {user.role === "DEVELOPER" &&
              (detailedProjects as DeveloperProjectsDetails[])
                .slice(startIndex, startIndex + limit)
                .map((item) => (
                  <DeveloperProjectDetailsCard key={item.id} item={item} />
                ))}

            {user.role === "TEAMLEAD" &&
              (detailedProjects as TeamleadProjectsDetails[])
                .slice(startIndex, startIndex + limit)
                .map((item) => (
                  <TeamleadProjectDetailsCard key={item.id} item={item} />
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
    </ProfileSectionWrapper_shared>
  );
};

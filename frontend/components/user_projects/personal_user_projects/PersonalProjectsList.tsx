"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaPlus } from "react-icons/fa6";
import { LuFolderCode } from "react-icons/lu";
import type { User } from "@/api/auth/types";
import { Pagination } from "@/components/ui/Pagination";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { usePagination } from "@/hooks/usePagination";
import { PersonalProjectCard } from "./PersonalProjectCard";
import { useDeletePersonalProject, useGetUserPersonalProjects } from "@/api/personalProjects/personal-projects.hooks";
import { ProfileSection } from "@/components/accounts/shared/layout/ProfileSection";
import { ProfileErrorState } from "@/components/accounts/shared/layout/ProfileErrorState";
import { ProfileEmptyState } from "@/components/accounts/shared/layout/ProfileEmptyState";


export const PersonalProjectsList = ({ user }: { user?: User }) => {
    
  const router = useRouter();
  const { user: currentUser } = useAppUserData();
  const targetUser = user ?? currentUser;
  const isOwn = targetUser.id === currentUser.id;
  const canManage = isOwn || currentUser.role === "ADMIN";

  const {
    data: projects = [],
    isLoading,
    isError,
    refetch,
  } = useGetUserPersonalProjects(targetUser.id, {
    enabled: Boolean(targetUser.id),
  });

  const deleteProject = useDeletePersonalProject();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { page, limit, totalPages, goToPage, setTotalItems } = usePagination({
    initialPage: 1,
    initialLimit: 4,
  });

  useEffect(() => {
    setTotalItems(projects.length);
  }, [projects.length, setTotalItems]);

  useEffect(() => {
    if (page > totalPages) {
      goToPage(totalPages);
    }
  }, [page, totalPages, goToPage]);

  const startIndex = (page - 1) * limit;
  const visibleProjects = projects.slice(startIndex, startIndex + limit);

  const goToCreate = () => {
    router.push("/profile/personal_projects/create");
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteProject.mutateAsync(id);
    } finally {
      setDeletingId(null);
    }
  };

  const headerAction = isOwn ? (
    <PrimaryButton
      type="button"
      variant="primary"
      onClick={goToCreate}
      className="!py-1.5 !px-3 text-xs sm:text-sm whitespace-nowrap"
    >
      <FaPlus className="w-3 h-3" />
      <span>Добавить проект</span>
    </PrimaryButton>
  ) : null;

  return (
    <ProfileSection
      title="Личные проекты"
      subtitle={
        isOwn
          ? `Ваши pet-проекты и портфолио (${projects.length})`
          : `Личные проекты пользователя (${projects.length})`
      }
      icon={LuFolderCode}
      headerAction={headerAction}
    >
      {isLoading ? (
        <div className="space-y-3">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="h-32 rounded-2xl bg-white/[0.03] border border-white/[0.06] animate-pulse"
            />
          ))}
        </div>
      ) : isError ? (
        <ProfileErrorState onRetry={() => refetch()} />
      ) : projects.length === 0 ? (
        <ProfileEmptyState
          icon={LuFolderCode}
          title="Личных проектов пока нет"
          subtitle={
            isOwn
              ? "Добавьте свои pet-проекты со стеком технологий, описанием, ссылками и ADR"
              : "Пользователь ещё не добавил личные проекты"
          }
          action={
            isOwn ? (
              <PrimaryButton
                type="button"
                variant="primary"
                onClick={goToCreate}
              >
                <FaPlus className="w-3 h-3" />
                <span>Добавить первый проект</span>
              </PrimaryButton>
            ) : null
          }
        />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 items-stretch">
            {visibleProjects.map((project) => (
              <PersonalProjectCard
                key={project.id}
                project={project}
                canManage={canManage}
                onDelete={handleDelete}
                isDeleting={deletingId === project.id && deleteProject.isPending}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pt-2 flex justify-center">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            </div>
          )}
        </div>
      )}
    </ProfileSection>
  );
};

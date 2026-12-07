"use client";

import { useEffect, useState } from "react";
import { FaPlus, FaRegLightbulb } from "react-icons/fa6";
import { User } from "@/api/auth/types";
import {
  useGetIdeas,
  useRateProjectIdea,
  useRemoveIdeaRating,
} from "@/api/ideas/ideas.hooks";
import type { IdeaProject } from "@/api/ideas/types";

import { IdeaFormModal } from "@/components/ideas/IdeaFormModal";
import { IdeasGridSkeleton } from "@/components/skeletons/IdeasSkeleton";
import { Pagination } from "@/components/ui/Pagination";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { usePagination } from "@/hooks/usePagination";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { ProfileErrorState } from "../layout/ProfileErrorState";
import { ProfileSection } from "../layout/ProfileSection";
import { IdeaProjectCard } from "./IdeasCard";

export const IdeasSection = ({ user }: { user?: User }) => {
  const { user: currentUser } = useAppUserData();
  const targetUser = user ?? currentUser;
  const isOwn = targetUser.id === currentUser.id;

  const [selectedIdea, setSelectedIdea] = useState<IdeaProject | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingIdea, setEditingIdea] = useState<IdeaProject | null>(null);

  const { page, limit, totalPages, setTotalItems, goToPage } = usePagination({
    initialPage: 1,
    initialLimit: 4,
  });

  const { data, isLoading, isFetching, isError, error, refetch } = useGetIdeas({
    authorId: targetUser.id,
    page,
    limit,
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const rateProject = useRateProjectIdea();
  const removeRating = useRemoveIdeaRating();

  const ideasProjects = data?.items ?? targetUser.ideaProjects ?? [];
  const totalCount = data?.total ?? ideasProjects.length;

  useEffect(() => {
    if (data?.total !== undefined) {
      setTotalItems(data.total);
    }
  }, [data?.total, setTotalItems]);

  const openCreateModal = () => {
    setEditingIdea(null);
    setIsFormOpen(true);
  };

  const headerAction = isOwn ? (
    <PrimaryButton
      type="button"
      variant="primary"
      onClick={openCreateModal}
      className="!py-1.5 !px-3 text-xs sm:text-sm whitespace-nowrap"
    >
      <FaPlus className="w-3 h-3" />
      <span>Добавить идею</span>
    </PrimaryButton>
  ) : null;

  return (
    <>
      <ProfileSection
        title="Идеи"
        subtitle={
          isOwn
            ? `Ваши идеи и pet-проекты (${totalCount})`
            : `Идеи и pet-проекты пользователя (${totalCount})`
        }
        icon={FaRegLightbulb}
        headerAction={headerAction}
      >
        {isLoading && !data ? (
          <IdeasGridSkeleton count={2} />
        ) : isError ? (
          <ProfileErrorState
            message={error?.message || "Не удалось загрузить идеи"}
            onRetry={() => refetch()}
          />
        ) : ideasProjects.length === 0 ? (
          <ProfileEmptyState
            icon={FaRegLightbulb}
            title="Идей пока нет"
            subtitle={
              isOwn
                ? "Поделитесь идеей или pet-проектом, чтобы собрать оценки и отзывы сообщества"
                : "Пользователь ещё не опубликовал идеи"
            }
            action={
              isOwn ? (
                <PrimaryButton
                  type="button"
                  variant="primary"
                  onClick={openCreateModal}
                >
                  <FaPlus className="w-3 h-3" />
                  <span>Добавить первую идею</span>
                </PrimaryButton>
              ) : null
            }
          />
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4 items-stretch">
              {ideasProjects.map((project) => (
                <IdeaProjectCard
                  key={project.id}
                  project={project}
                  canManage={isOwn || currentUser.role === "ADMIN"}
                  onRate={(id, value) => rateProject.mutate({ id, value })}
                  onClearRating={(id) => removeRating.mutate(id)}
                  isRatingPending={
                    rateProject.isPending || removeRating.isPending
                  }
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pt-2 flex justify-center">
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={goToPage}
                  disabled={isFetching}
                />
              </div>
            )}
          </div>
        )}
      </ProfileSection>

      {/* {selectedIdea && (
        <IdeaDetailModal
          idea={selectedIdea}
          onClose={() => setSelectedIdea(null)}
          onEdit={openEditModal}
        />
      )} */}

      {/* <IdeaFormModal
        isOpen={isFormOpen}
        editingIdea={editingIdea}
        onClose={() => {
          setIsFormOpen(false);
          setEditingIdea(null);
        }}
      /> */}
    </>
  );
};

export default IdeasSection;

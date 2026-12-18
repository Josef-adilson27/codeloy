"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiBriefcase, FiPlus } from "react-icons/fi";
import { toast } from "sonner";
import {
  useDeleteExperience,
  useGetCurrentUserExperienceList,
} from "@/api/user/user.hooks";
import ModalWrapper from "@/components/modals/ModalWrapper";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

import { ProfileEmptyState } from "../shared/layout/ProfileEmptyState";
import { ProfileErrorState } from "../shared/layout/ProfileErrorState";
import { ProfileSection } from "../shared/layout/ProfileSection";
import { ExperienceList } from "../shared/experince/ExperienceList";
import { UserExperienceType } from "../shared/experince/types";

export const AccountExperiencesSection = () => {
  const router = useRouter();

  const {
    data: experiences = [],
    isLoading,
    error,
    refetch,
    isError,
  } = useGetCurrentUserExperienceList();

  const deleteExperience = useDeleteExperience();

  const [pendingDelete, setPendingDelete] = useState<UserExperienceType | null>(
    null,
  );

  const openCreatePage = () => {
    router.push("/profile/experience/create");
  };

  const openEditPage = (_exp: UserExperienceType, id: string) => {
    router.push(`/profile/experience/${id}/edit`);
  };

  const confirmDelete = async () => {
    if (!pendingDelete?.id) return;
    try {
      await deleteExperience.mutateAsync(pendingDelete.id);
      toast.success("Запись удалена");
      setPendingDelete(null);
    } catch {
      toast.error("Не удалось удалить запись");
    }
  };

  const addButton = (
    <PrimaryButton
      type="button"
      variant="primary"
      onClick={openCreatePage}
      className="!py-1.5 !px-3 text-xs sm:text-sm"
    >
      <FiPlus className="w-3.5 h-3.5" />
      Добавить
    </PrimaryButton>
  );

  return (
    <ProfileSection
      title="Опыт работы"
      subtitle={
        experiences.length > 0
          ? `Добавлено мест работы: ${experiences.length}`
          : "Компании, должности и ключевые проекты"
      }
      icon={FiBriefcase}
      headerAction={addButton}
    >
      {isLoading ? (
        <SkeletonFactory type="account.experience" />
      ) : isError || error ? (
        <ProfileErrorState
          onRetry={() => refetch()}
        />
      ) : experiences.length === 0 ? (
        <ProfileEmptyState
          icon={FiBriefcase}
          title="Опыт пока не добавлен"
          subtitle="Расскажите о местах работы, позициях и технологиях"
          action={
            <PrimaryButton
              type="button"
              variant="primary"
              onClick={openCreatePage}
            >
              <FiPlus className="w-3.5 h-3.5" />
              <span>Добавить опыт</span>
            </PrimaryButton>
          }
        />
      ) : (
        <ExperienceList
          experiences={experiences}
          onEdit={openEditPage}
          onDelete={(id) => {
            const target = experiences.find((e) => e.id === id) ?? null;
            setPendingDelete(target);
          }}
        />
      )}

      {pendingDelete && (
        <ModalWrapper
          title="Удалить запись об опыте?"
          desc={`Запись «${pendingDelete.companyName} — ${pendingDelete.position}» будет удалена без возможности восстановления.`}
          onClose={() => !deleteExperience.isPending && setPendingDelete(null)}
        >
          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
            <PrimaryButton
              type="button"
              variant="gray_800"
              className="w-full sm:flex-1"
              onClick={() => setPendingDelete(null)}
              disabled={deleteExperience.isPending}
            >
              Отмена
            </PrimaryButton>
            <PrimaryButton
              type="button"
              variant="danger"
              className="w-full sm:flex-1"
              onClick={confirmDelete}
              disabled={deleteExperience.isPending}
              loading={deleteExperience.isPending}
            >
              Удалить
            </PrimaryButton>
          </div>
        </ModalWrapper>
      )}
    </ProfileSection>
  );
};

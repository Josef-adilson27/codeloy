"use client";

import { useState } from "react";
import { FiBriefcase, FiPlus } from "react-icons/fi";
import { toast } from "sonner";
import {
  useCreateExperience,
  useDeleteExperience,
  useGetExperience,
  useUpdateExperience,
} from "@/api/user/user.hooks";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { AccountExperienceSkeleton } from "@/components/skeletons/AccountSectionSkeletons";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useModal } from "@/contexts/ModalContext";
import { ExperienceFormValues } from "@/schemas/experience.schema";

import { ProfileEmptyState } from "../shared/layout/ProfileEmptyState";
import { ProfileErrorState } from "../shared/layout/ProfileErrorState";
import { ProfileSection } from "../shared/layout/ProfileSection";
import { ExperienceList } from "../shared/experince/ExperienceList";
import { UserExperienceType } from "../shared/experince/types";

export const AccountExperiencesSection = () => {
  const {
    data: experiences = [],
    isLoading,
    error,
    refetch,
    isError,
  } = useGetExperience();

  const createExperience = useCreateExperience();
  const updateExperience = useUpdateExperience();
  const deleteExperience = useDeleteExperience();

  const { openModal, closeModal } = useModal();
  const [pendingDelete, setPendingDelete] = useState<UserExperienceType | null>(
    null,
  );

  const handleSave = async (data: ExperienceFormValues, targetId?: string) => {
    const payload: UserExperienceType = {
      id: targetId,
      companyName: data.companyName,
      companyUrl: data.companyUrl || undefined,
      companyLogo: data.companyLogo || undefined,
      position: data.position,
      location: data.location || undefined,
      startDate: data.startDate,
      endDate: data.isCurrent ? undefined : data.endDate || undefined,
      isCurrent: data.isCurrent,
      description: data.description || undefined,
      techStack: data.techStack
        ? data.techStack
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    };

    try {
      if (targetId) {
        await updateExperience.mutateAsync(payload);
        toast.success("Опыт работы обновлён");
      } else {
        await createExperience.mutateAsync(payload);
        toast.success("Опыт работы добавлен");
      }
      closeModal("experienceFormModal");
    } catch {
      toast.error("Не удалось сохранить запись об опыте");
    }
  };

  const handleEdit = (exp: UserExperienceType, id: string) => {
    openModal("experienceFormModal", {
      experience: { ...exp, id },
      onSave: (data) => handleSave(data, id),
    });
  };

  const handleAdd = () => {
    openModal("experienceFormModal", {
      experience: null,
      onSave: (data) => handleSave(data),
    });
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
      onClick={handleAdd}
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
        <AccountExperienceSkeleton />
      ) : isError || error ? (
        <ProfileErrorState
          message={error?.message || "Не удалось загрузить опыт работы"}
          onRetry={() => refetch()}
        />
      ) : experiences.length === 0 ? (
        <ProfileEmptyState
          icon={FiBriefcase}
          title="Опыт пока не добавлен"
          subtitle="Расскажите о местах работы, позициях и технологиях"
        />
      ) : (
        <ExperienceList
          experiences={experiences}
          onEdit={handleEdit}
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

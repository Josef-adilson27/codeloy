"use client";

import { useState } from "react";
import { ExperienceSectionHeader } from "./ExperienceSectionHeader";
import {
  useCreateExperience,
  useDeleteExperience,
  useGetExperience,
  useUpdateExperience,
} from "@/api/user/user.hooks";
import { UserExperienceType } from "./types";
import { ExperienceFormValues } from "@/schemas/experience.schema";
import { ExperienceList } from "./ExperienceList";
import { useModal } from "@/contexts/ModalContext";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { toast } from "sonner";
import { AccountExperienceSkeleton } from "@/components/skeletons/AccountSectionSkeletons";

export const UserExperience = () => {
  const createExperience = useCreateExperience();
  const updateExperience = useUpdateExperience();
  const deleteExperience = useDeleteExperience();
  const { data: experiences = [], isLoading } = useGetExperience();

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

  return (
    <section className="card-primary p-4 sm:p-5 space-y-5">
      <ExperienceSectionHeader count={experiences.length} onAdd={handleAdd} />

      {isLoading ? (
        <AccountExperienceSkeleton />
      ) : (
        <ExperienceList
          experiences={experiences}
          onEdit={handleEdit}
          onDelete={(id) => {
            const target = experiences.find((e) => e.id === id) ?? null;
            setPendingDelete(target);
          }}
          onAdd={handleAdd}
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
    </section>
  );
};

// components/profile/experience/UserExperience.tsx
"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ExperienceSectionHeader } from "./ExperienceSectionHeader";
import { ExperienceFormModal } from "../../modals/ExperienceFormModal";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  useCreateExperience,
  useDeleteExperience,
  useGetExperience,
  useUpdateExperience,
  useUpdateUserProfile,
} from "@/api/user/user.hooks";
import { UserExperienceType } from "./types";
import { ExperienceFormValues } from "@/schemas/experience.schema";
import { ExperienceList } from "./ExperienceList";
import { useModal } from "@/contexts/ModalContext";

export const UserExperience = () => {
  const createExperience = useCreateExperience();
  const updateExperience = useUpdateExperience();
  const deleteExperience = useDeleteExperience();
  const { data: experienceData } = useGetExperience();

  const isPending =
    updateExperience.isPending ||
    createExperience.isPending ||
    deleteExperience.isPending;

  const [experiences, setExperiences] = useState<UserExperienceType[]>([]);

  useEffect(() => {
    if (experienceData) {
      setExperiences(experienceData);
    }
  }, [experienceData]);

  const { openModal, closeModal } = useModal();

  const [editingExperience, setEditingExperience] =
    useState<UserExperienceType | null>(null);

  const handleEdit = (exp: UserExperienceType, id: string) => {
    setEditingExperience({ ...exp, id });
    openModal("experienceFormModal", {
      onSave: handleSave,
      experience: experiences[0],
    });
  };

  const handleClose = () => {
    setEditingExperience(null);
    closeModal("experienceFormModal");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить запись об опыте работы?")) return;
    await deleteExperience.mutateAsync(id);
  };

  const handleSave = async (data: ExperienceFormValues) => {
    const newData: UserExperienceType = {
      id: editingExperience?.id || undefined,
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

    if (editingExperience) {
      await updateExperience.mutateAsync(newData);
    } else {
      await createExperience.mutateAsync(newData);
    }
    handleClose();
  };

  const handleModal = () => {
    setEditingExperience(null);
    openModal("experienceFormModal", {
      onSave: handleSave,
      experience: experiences.length == 1 ? experiences[0] : null,
    });
  };

  return (
    <div className="space-y-4">
      <ExperienceSectionHeader count={experiences.length} onAdd={handleModal} />
      <ExperienceList
        experiences={experiences ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

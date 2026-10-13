// components/profile/experience/UserExperience.tsx
"use client";

import { useState } from "react";
import { toast } from "sonner";

import { ExperienceSectionHeader } from "./ExperienceSectionHeader";
import { ExperienceEmpty } from "./ExperienceEmpty";
import { ExperienceList } from "./ExperienceList";
import { ExperienceForm } from "./ExperienceForm";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useUpdateUserProfile } from "@/api/user/user.hooks";
import { UserExperienceType } from "./types";
import { ExperienceFormValues } from "@/schemas/experience.schema";

interface UserExperienceProps {
  isOwner?: boolean;
}

export const UserExperience = ({ isOwner = true }: UserExperienceProps) => {

  const { user } = useAppUserData();
  const updateUserProfile = useUpdateUserProfile();

  const [experiences, setExperiences] = useState<UserExperienceType[]>(
    user?.experiences || [],
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExperience, setEditingExperience] =
    useState<UserExperienceType | null>(null);

  const handleAdd = () => {
    setEditingExperience(null);
    setIsFormOpen(true);
  };

  const handleEdit = (exp: UserExperienceType) => {
    setEditingExperience(exp);
    setIsFormOpen(true);
  };

  const handleClose = () => {
    setIsFormOpen(false);
    setEditingExperience(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить запись об опыте работы?")) return;

    const updated = experiences.filter((e) => e.id !== id);
    setExperiences(updated);

    try {
      await updateUserProfile.mutateAsync({ experiences: updated });
      toast.success("Запись удалена");
    } catch (error) {
      // Откат при ошибке
      setExperiences(experiences);
      toast.error("Не удалось удалить запись");
    }
  };

  const handleSave = async (data: ExperienceFormValues) => {
    const newExperience: UserExperienceType = {
      id: editingExperience?.id || crypto.randomUUID(),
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

    let updated: UserExperienceType[];

    if (editingExperience) {
      // Обновление
      updated = experiences.map((e) =>
        e.id === editingExperience.id ? newExperience : e,
      );
    } else {
      // Добавление
      const withoutCurrent = data.isCurrent
        ? experiences.map((e) => ({ ...e, isCurrent: false }))
        : experiences;
      updated = [...withoutCurrent, newExperience];
    }

    setExperiences(updated);

    try {
      await updateUserProfile.mutateAsync({ experiences: updated });
      toast.success(editingExperience ? "Опыт обновлён" : "Компания добавлена");
      handleClose();
    } catch (error) {
      // Откат при ошибке
      setExperiences(experiences);
      toast.error("Не удалось сохранить");
    }
  };

  return (
    <div className="space-y-4">
      {/* Заголовок */}
      <ExperienceSectionHeader
        count={experiences.length}
        isOwner={isOwner}
        onAdd={handleAdd}
      />

      {/* <ExperienceList
          experiences={experiences}
          isOwner={isOwner}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
    */}

      {/* Форма */}
      <ExperienceForm
        experience={editingExperience}
        isOpen={isFormOpen}
        onClose={handleClose}
        onSave={handleSave}
        isSaving={updateUserProfile.isPending}
      />
    </div>
  );
};

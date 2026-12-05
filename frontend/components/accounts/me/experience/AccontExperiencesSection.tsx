"use client";

import { useState } from "react";

import {
  useCreateExperience,
  useDeleteExperience,
  useGetExperience,
  useUpdateExperience,
} from "@/api/user/user.hooks";
import { UserExperienceType } from "./types";
import { ExperienceFormValues } from "@/schemas/experience.schema";

import { useModal } from "@/contexts/ModalContext";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { toast } from "sonner";
import { AccountExperienceSkeleton } from "@/components/skeletons/AccountSectionSkeletons";
import { ExperienceList } from "./ExperienceList";
import { FiBriefcase, FiPlus } from "react-icons/fi";
import { ProfileSectionWrapper_shared } from "../../shared/ProfileSectionWrapper_shared";
import { SharedEmptyState } from "../../shared/SharedEmptyState";

export const AccontExperiencesSection = () => {
  const {
    data: experiences = [],
    isLoading,
    error,
    refetch,
    isError,
  } = useGetExperience();

  const experience = experiences;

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

  const MS_IN_MONTH = 30.4375 * 24 * 60 * 60 * 1000;

  const plural = (n: number, forms: [string, string, string]): string => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return forms[0];
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14))
      return forms[1];
    return forms[2];
  };

  const calcTotalMonths = (list: UserExperienceType[]): number => {
    const now = Date.now();

    const intervals = list
      .map((e) => ({
        start: new Date(e.startDate).getTime(),
        end: e.isCurrent || !e.endDate ? now : new Date(e.endDate).getTime(),
      }))
      .filter(
        ({ start, end }) =>
          Number.isFinite(start) && Number.isFinite(end) && end >= start,
      )
      .sort((a, b) => a.start - b.start);

    let total = 0;
    let curStart: number | null = null;
    let curEnd = 0;

    for (const { start, end } of intervals) {
      if (curStart === null) {
        curStart = start;
        curEnd = end;
      } else if (start <= curEnd) {
        curEnd = Math.max(curEnd, end);
      } else {
        total += curEnd - curStart;
        curStart = start;
        curEnd = end;
      }
    }
    if (curStart !== null) total += curEnd - curStart;

    return Math.floor(total / MS_IN_MONTH);
  };

  const actioin = (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
      <PrimaryButton type="button" variant="primary" onClick={handleAdd}>
        <FiPlus className="w-3.5 h-3.5" />
        Добавить
      </PrimaryButton>
    </div>
  );

  return (
    <ProfileSectionWrapper_shared
      title="Опыт работы"
      subtitle={`${experiences.length}`}
      icon={FiBriefcase}
      headerAction={actioin}
    >
      {isLoading ? (
        <AccountExperienceSkeleton />
      ) : experiences.length === 0 ? (
        <SharedEmptyState
          icon={FiBriefcase}
          title="Опыт пока не добавлен"
          subTitle=""
        />
      ) : isError || error ? (
        <div className="flex flex-col items-center justify-center gap-3 p-6 bg-red-500/10 border border-red-500/20 rounded-xl text-center">
          <p className="text-red-400 text-sm">
            {error?.message || "Не удалось загрузить фотографии"}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition text-sm"
          >
            Попробовать снова
          </button>
        </div>
      ) : (
        <ExperienceList
          experiences={experience}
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
    </ProfileSectionWrapper_shared>
  );
};

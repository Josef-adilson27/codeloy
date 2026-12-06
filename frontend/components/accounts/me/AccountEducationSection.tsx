"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiCheck, FiEdit2, FiX } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import { toast } from "sonner";
import { useUpdateUserProfile } from "@/api/user/user.hooks";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  EducationFormValues,
  educationSchema,
} from "@/schemas/education.schema";
import { ProfileEmptyState } from "../shared/layout/ProfileEmptyState";
import { ProfileSection } from "../shared/layout/ProfileSection";
import { ProfileEducationView } from "../shared/sections/ProfileEducationView";
import { hasEducationData, toEducationValues } from "../shared/utils";

export const AccountEducationSection = () => {
  const { user } = useAppUserData();
  const updateUserProfile = useUpdateUserProfile();
  const [isEditing, setIsEditing] = useState(false);

  const educationValues = toEducationValues(user.education);
  const hasEducation = hasEducationData(user.education);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<EducationFormValues>({
    resolver: zodResolver(educationSchema),
    mode: "onChange",
    defaultValues: educationValues,
  });

  useEffect(() => {
    if (!isEditing) {
      reset(toEducationValues(user.education));
    }
  }, [user.education, isEditing, reset]);

  const isCurrent = Boolean(watch("isCurrent"));

  const handleToggleCurrent = (checked: boolean) => {
    setValue("isCurrent", checked, { shouldDirty: true, shouldValidate: true });
    if (checked) {
      setValue("endDate", "", { shouldValidate: true });
      setValue("graduated", false, { shouldValidate: true });
    }
  };

  const onSave = async (data: EducationFormValues) => {
    try {
      await updateUserProfile.mutateAsync({ education: data });
      toast.success("Данные об образовании обновлены");
      setIsEditing(false);
    } catch {
      toast.error("Не удалось сохранить образование");
    }
  };

  const handleCancel = () => {
    reset(toEducationValues(user.education));
    setIsEditing(false);
  };

  const headerAction = !isEditing ? (
    <PrimaryButton
      type="button"
      variant="gray_800"
      onClick={() => setIsEditing(true)}
      className="!py-1.5 !px-3 text-xs sm:text-sm"
    >
      <FiEdit2 className="w-3.5 h-3.5" />
      {hasEducation ? "Редактировать" : "Добавить"}
    </PrimaryButton>
  ) : null;

  return (
    <ProfileSection
      title="Образование"
      subtitle="Вуз, направление подготовки и сроки обучения"
      icon={LuGraduationCap}
      headerAction={headerAction}
    >
      {!isEditing ? (
        hasEducation ? (
          <ProfileEducationView education={educationValues} />
        ) : (
          <ProfileEmptyState
            icon={LuGraduationCap}
            title="Образование пока не указано"
            subtitle="Укажите университет, степень и направление подготовки"
            action={
              <PrimaryButton
                type="button"
                variant="primary"
                onClick={() => setIsEditing(true)}
              >
                Добавить образование
              </PrimaryButton>
            }
          />
        )
      ) : (
        <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PrimaryInput
              label="Название вуза"
              placeholder="МГУ им. Ломоносова"
              error={errors.institution?.message}
              {...register("institution")}
            />

            <PrimaryInput
              label="Специализация"
              placeholder="Программная инженерия"
              error={errors.specialization?.message}
              {...register("specialization")}
            />

            <PrimaryInput
              label="Степень"
              placeholder="Бакалавр / Магистр"
              error={errors.degree?.message}
              {...register("degree")}
            />

            <PrimaryInput
              label="Направление"
              placeholder="Прикладная математика"
              error={errors.fieldOfStudy?.message}
              {...register("fieldOfStudy")}
            />

            <PrimaryInput
              label="Дата начала"
              type="date"
              error={errors.startDate?.message}
              {...register("startDate", { deps: ["endDate"] })}
            />

            <PrimaryInput
              label="Дата окончания"
              type="date"
              disabled={isCurrent}
              error={errors.endDate?.message}
              {...register("endDate")}
            />

            <PrimaryInput
              label="Средний балл"
              placeholder="4.8"
              error={errors.grade?.message}
              {...register("grade")}
            />

            <div className="flex flex-wrap items-center gap-4 pt-2 md:pt-6">
              <label className="inline-flex items-center gap-2 text-sm text-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isCurrent}
                  onChange={(e) => handleToggleCurrent(e.target.checked)}
                  className="h-4 w-4 accent-blue-500 rounded border-gray-600 bg-gray-800"
                />
                <span>Учусь сейчас</span>
              </label>

              <label className="inline-flex items-center gap-2 text-sm text-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={isCurrent}
                  {...register("graduated")}
                  className="h-4 w-4 accent-blue-500 rounded border-gray-600 bg-gray-800 disabled:opacity-50"
                />
                <span>Окончил</span>
              </label>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="education-description"
                className="block text-sm font-medium text-gray-300 pl-1 mb-2"
              >
                Описание
              </label>
              <textarea
                id="education-description"
                rows={3}
                placeholder="Ключевые достижения, дипломный проект, курсы..."
                {...register("description")}
                className="w-full px-3 py-2.5 bg-[#1b2232] border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-y"
              />
              {errors.description && (
                <p className="text-red-400 text-xs mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2 border-t border-gray-800/80">
            <PrimaryButton
              type="button"
              variant="gray_800"
              onClick={handleCancel}
              disabled={updateUserProfile.isPending}
              className="w-full sm:w-auto"
            >
              <FiX className="w-4 h-4" />
              Отменить
            </PrimaryButton>
            <PrimaryButton
              type="submit"
              variant="primary"
              disabled={updateUserProfile.isPending}
              loading={updateUserProfile.isPending}
              className="w-full sm:w-auto"
            >
              <FiCheck className="w-4 h-4" />
              Сохранить
            </PrimaryButton>
          </div>
        </form>
      )}
    </ProfileSection>
  );
};

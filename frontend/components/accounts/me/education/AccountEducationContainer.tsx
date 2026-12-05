"use client";

import { useEffect, useState } from "react";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { ProfileSectionWrapper_shared } from "@/components/accounts/shared/ProfileSectionWrapper_shared";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import {
  EducationFormValues,
  educationSchema,
} from "@/schemas/education.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateUserProfile } from "@/api/user/user.hooks";
import { FiCheck, FiEdit2, FiX } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { toast } from "sonner";

const EMPTY_EDUCATION: EducationFormValues = {
  institution: "",
  specialization: "",
  degree: "",
  fieldOfStudy: "",
  startDate: "",
  endDate: "",
  grade: "",
  description: "",
  graduated: false,
  isCurrent: false,
};

const toEducationValues = (edu: unknown): EducationFormValues => {
  if (!edu || typeof edu !== "object") return EMPTY_EDUCATION;
  const e = edu as Partial<EducationFormValues>;
  return {
    institution: e.institution ?? "",
    specialization: e.specialization ?? "",
    degree: e.degree ?? "",
    fieldOfStudy: e.fieldOfStudy ?? "",
    startDate: e.startDate ? String(e.startDate).split("T")[0] : "",
    endDate: e.endDate ? String(e.endDate).split("T")[0] : "",
    grade: e.grade ?? "",
    description: e.description ?? "",
    graduated: Boolean(e.graduated),
    isCurrent: Boolean(e.isCurrent),
  };
};

export const AccountEducationSection = () => {
  const { user } = useAppUserData();
  const updateUserProfile = useUpdateUserProfile();
  const [isEditing, setIsEditing] = useState(false);

  const educationValues = toEducationValues(user.education);
  const hasEducation = Boolean(
    educationValues.institution ||
      educationValues.specialization ||
      educationValues.degree ||
      educationValues.fieldOfStudy,
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<EducationFormValues>({
    resolver: zodResolver(educationSchema) ,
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
      await updateUserProfile.mutateAsync({
        education: data ,
      });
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
    <ProfileSectionWrapper_shared
      title="Образование"
      subtitle="Вуз, направление подготовки и сроки обучения"
      icon={LuGraduationCap}
      headerAction={headerAction}
    >
      {!isEditing ? (
        hasEducation ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="text-base font-semibold text-white">
                  {educationValues.institution || "Учебное заведение не указано"}
                </h4>
                {(educationValues.degree || educationValues.specialization) && (
                  <p className="text-sm text-gray-300 mt-0.5">
                    {[educationValues.degree, educationValues.specialization]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
              </div>
              {educationValues.isCurrent ? (
                <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Учусь сейчас
                </span>
              ) : (
                educationValues.graduated && (
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-500/15 text-blue-400 border border-blue-500/30">
                    Окончил
                  </span>
                )
              )}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-3 border-t border-gray-800/80">
              <div>
                <dt className="text-xs text-gray-500">Направление</dt>
                <dd className="text-sm text-gray-200 mt-0.5">
                  {educationValues.fieldOfStudy || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Период</dt>
                <dd className="text-sm text-gray-200 mt-0.5 tabular-nums">
                  {educationValues.startDate || "—"}
                  {" — "}
                  {educationValues.isCurrent
                    ? "по настоящее время"
                    : educationValues.endDate || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Средний балл</dt>
                <dd className="text-sm text-gray-200 mt-0.5 tabular-nums">
                  {educationValues.grade || "—"}
                </dd>
              </div>
            </dl>

            {educationValues.description && (
              <div className="pt-3 border-t border-gray-800/80">
                <p className="text-xs text-gray-500 mb-1">Описание</p>
                <p className="text-sm text-gray-300 whitespace-pre-line">
                  {educationValues.description}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center text-center py-8 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
            <div className="w-11 h-11 rounded-full bg-gray-800/80 flex items-center justify-center mb-3">
              <LuGraduationCap className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-sm font-medium text-gray-200">
              Образование пока не указано
            </p>
            <p className="text-xs text-gray-500 mt-1 max-w-xs mb-4">
              Укажите университет, степень и направление подготовки
            </p>
            <PrimaryButton
              type="button"
              variant="primary"
              onClick={() => setIsEditing(true)}
            >
              Добавить образование
            </PrimaryButton>
          </div>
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
    </ProfileSectionWrapper_shared>
  );
};
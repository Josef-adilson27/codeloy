"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaCheck } from "react-icons/fa6";
import { FiBriefcase } from "react-icons/fi";

import { PrimaryButton } from "@/components/ui/PrimaryButton";
import {
  ExperienceFormValues,
  experienceSchema,
} from "@/schemas/experience.schema";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { UserExperienceType } from "../accounts/shared/experince/types";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "../ui/inputs/PrimaryTextarea";

const EMPTY_VALUES: ExperienceFormValues = {
  companyName: "",
  companyUrl: "",
  companyLogo: "",
  position: "",
  location: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  description: "",
  techStack: "",
};

const toFormValues = (
  experience: UserExperienceType,
): ExperienceFormValues => ({
  companyName: experience.companyName,
  companyUrl: experience.companyUrl || "",
  companyLogo: experience.companyLogo || "",
  position: experience.position,
  location: experience.location || "",
  startDate: experience.startDate.split("T")[0],
  endDate: experience.endDate?.split("T")[0] || "",
  isCurrent: experience.isCurrent,
  description: experience.description || "",
  techStack: experience.techStack?.join(", ") || "",
});

const DESCRIPTION_MAX = 500;

type Props = ModalPropsMap["experienceFormModal"] & { onClose: () => void };

export const ExperienceFormModal = ({
  experience,
  onClose,
  onSave,
  isSaving = false,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceSchema),
    mode: "onChange",
    defaultValues: EMPTY_VALUES,
  });

  const isCurrent = !!watch("isCurrent");
  const startDate = watch("startDate");
  const descriptionValue = watch("description") ?? "";

  useEffect(() => {
    reset(experience ? toFormValues(experience) : EMPTY_VALUES);
  }, [experience, reset]);

  const handleTypeChange = (current: boolean) => {
    setValue("isCurrent", current, { shouldDirty: true, shouldValidate: true });
    if (current) {
      setValue("endDate", "", { shouldValidate: true });
    }
  };

  return (
    <ModalWrapper
      title={experience ? "Редактировать опыт" : "Добавить опыт"}
      desc="Расскажите, где вы работали и чем занимались"
      icon={FiBriefcase}
      size="lg"
      disableClose={isSaving}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
        {/* Тип записи */}
        <div>
          <span
            id="experience-type-label"
            className="block text-sm font-medium text-gray-300 mb-1.5 pl-0.5"
          >
            Тип записи
          </span>
          <div
            role="radiogroup"
            aria-labelledby="experience-type-label"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2"
          >
            <button
              type="button"
              role="radio"
              aria-checked={!isCurrent}
              disabled={isSaving}
              onClick={() => handleTypeChange(false)}
              className={`min-h-[42px] px-4 py-2 rounded-xl border transition text-center text-sm font-medium cursor-pointer disabled:opacity-50 ${
                !isCurrent
                  ? "bg-blue-500/20 border-blue-500/40 text-white"
                  : "bg-gray-800/50 border-gray-700/80 text-gray-400 hover:text-white"
              }`}
            >
              Прошлый опыт
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={isCurrent}
              disabled={isSaving}
              onClick={() => handleTypeChange(true)}
              className={`min-h-[42px] px-4 py-2 rounded-xl border transition text-center text-sm font-medium cursor-pointer disabled:opacity-50 ${
                isCurrent
                  ? "bg-emerald-500/20 border-emerald-500/40 text-white"
                  : "bg-gray-800/50 border-gray-700/80 text-gray-400 hover:text-white"
              }`}
            >
              Текущая работа
            </button>
          </div>
        </div>

        {/* Компания и должность */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <PrimaryInput
            label="Название компании *"
            placeholder="Яндекс"
            disabled={isSaving}
            error={errors.companyName?.message}
            {...register("companyName")}
          />
          <PrimaryInput
            label="Должность *"
            placeholder="Senior Frontend Developer"
            disabled={isSaving}
            error={errors.position?.message}
            {...register("position")}
          />
        </div>

        {/* Сайт и локация */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <PrimaryInput
            label="Сайт компании"
            placeholder="https://yandex.ru"
            disabled={isSaving}
            error={errors.companyUrl?.message}
            {...register("companyUrl")}
          />
          <PrimaryInput
            label="Локация"
            placeholder="Москва"
            disabled={isSaving}
            error={errors.location?.message}
            {...register("location")}
          />
        </div>

        {/* Период */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <PrimaryInput
            label="Дата начала *"
            type="date"
            disabled={isSaving}
            error={errors.startDate?.message}
            {...register("startDate", { deps: ["endDate"] })}
          />
          <PrimaryInput
            label={isCurrent ? "Дата окончания" : "Дата окончания *"}
            type="date"
            min={startDate || undefined}
            disabled={isCurrent || isSaving}
            placeholder={isCurrent ? "По настоящее время" : undefined}
            error={errors.endDate?.message}
            {...register("endDate")}
          />
        </div>

        <PrimaryTextarea
          label="Описание"
          rows={3}
          maxLength={DESCRIPTION_MAX}
          showCharCount
          value={descriptionValue}
          disabled={isSaving}
          placeholder="Что делали, какие задачи решали..."
          error={errors.description?.message}
          {...register("description")}
        />

        <PrimaryInput
          label="Стек технологий"
          placeholder="React, TypeScript, Node.js"
          hint="Перечислите через запятую"
          disabled={isSaving}
          error={errors.techStack?.message}
          {...register("techStack")}
        />

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={onClose}
            disabled={isSaving}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton
            type="submit"
            variant="primary"
            fullWidth
            disabled={isSaving}
            loading={isSaving}
          >
            <FaCheck className="w-4 h-4 shrink-0" />
            <span>{experience ? "Сохранить" : "Добавить"}</span>
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

// components/profile/experience/ExperienceForm.tsx
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaCheck, FaXmark } from "react-icons/fa6";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import {
  ExperienceFormValues,
  experienceSchema,
} from "@/schemas/experience.schema";

import ModalWrapper from "@/components/modals/ModalWrapper";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { UserExperienceType } from "../accounts/shared/experince/types";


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
  const descriptionLength = (watch("description") ?? "").length;

  useEffect(() => {
    reset(experience ? toFormValues(experience) : EMPTY_VALUES);
  }, [experience, reset]);

  // При выборе "Текущая" сразу очищаем дату окончания и её ошибку.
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
      onClose={onClose}
    >
      <div className="w-full">
        <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
          {/* Тип записи */}
          <div>
            <span
              id="experience-type-label"
              className="block text-sm font-medium text-gray-300 mb-1.5"
            >
              Тип записи
            </span>
            <div
              role="radiogroup"
              aria-labelledby="experience-type-label"
              className="flex gap-2"
            >
              <button
                type="button"
                role="radio"
                aria-checked={!isCurrent}
                onClick={() => handleTypeChange(false)}
                className={`flex-1 px-4 py-2.5 rounded-lg border transition text-center text-sm ${
                  !isCurrent
                    ? "bg-blue-500/20 border-blue-500/30 text-white"
                    : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white"
                }`}
              >
                📜 Прошлый опыт
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={isCurrent}
                onClick={() => handleTypeChange(true)}
                className={`flex-1 px-4 py-2.5 rounded-lg border transition text-center text-sm ${
                  isCurrent
                    ? "bg-green-500/20 border-green-500/30 text-white"
                    : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white"
                }`}
              >
                🟢 Текущая
              </button>
            </div>
          </div>

          {/* Компания и должность */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <PrimaryInput
              label="Название компании *"
              placeholder="Яндекс"
              error={errors.companyName?.message}
              {...register("companyName")}
            />
            <PrimaryInput
              label="Должность *"
              placeholder="Senior Frontend Developer"
              error={errors.position?.message}
              {...register("position")}
            />
          </div>

          {/* Сайт и локация */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <PrimaryInput
              label="Сайт компании"
              placeholder="https://yandex.ru"
              error={errors.companyUrl?.message}
              {...register("companyUrl")}
            />
            <PrimaryInput
              label="Локация"
              placeholder="Москва"
              error={errors.location?.message}
              {...register("location")}
            />
          </div>

          {/* Период */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <PrimaryInput
              label="Дата начала *"
              type="date"
              error={errors.startDate?.message}
              // deps: при смене даты начала заново проверяем дату окончания,
              // иначе ошибка "раньше даты начала" не появится/не исчезнет
              {...register("startDate", { deps: ["endDate"] })}
            />
            <PrimaryInput
              label={isCurrent ? "Дата окончания" : "Дата окончания *"}
              type="date"
              min={startDate || undefined}
              disabled={isCurrent}
              placeholder={isCurrent ? "По настоящее время" : undefined}
              error={errors.endDate?.message}
              {...register("endDate")}
            />
          </div>

          {/* Описание */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="experience-description"
                className="block text-sm font-medium text-gray-300"
              >
                Описание
              </label>
              <span
                className={`text-xs tabular-nums ${
                  descriptionLength > DESCRIPTION_MAX
                    ? "text-red-400"
                    : "text-gray-500"
                }`}
              >
                {descriptionLength}/{DESCRIPTION_MAX}
              </span>
            </div>
            <textarea
              id="experience-description"
              {...register("description")}
              rows={3}
              placeholder="Что делали, какие задачи решали..."
              className={`w-full px-4 py-2.5 bg-gray-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none ${
                errors.description
                  ? "border-red-500/60 focus:ring-red-500/40"
                  : "border-gray-700 focus:ring-blue-500/50"
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-400">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Стек */}
          <div>
            <PrimaryInput
              label="Стек технологий"
              placeholder="React, TypeScript, Node.js"
              error={errors.techStack?.message}
              {...register("techStack")}
            />
            <p className="mt-1 text-xs text-gray-500">
              Перечислите через запятую
            </p>
          </div>

          {/* Кнопки */}
          <div className="flex gap-3 pt-2">
            <PrimaryButton
              type="button"
              variant="gray_800"
              className="flex-1"
              onClick={onClose}
              disabled={isSaving}
            >
              Отмена
            </PrimaryButton>
            <PrimaryButton
              type="submit"
              variant="primary"
              className="flex-1"
              disabled={isSaving}
              loading={isSaving}
            >
              <FaCheck className="w-4 h-4" />
              {experience ? "Сохранить" : "Добавить"}
            </PrimaryButton>
          </div>
        </form>
      </div>
    </ModalWrapper>
  );
};

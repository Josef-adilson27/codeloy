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
import { UserExperienceType } from "./types";
import ModalWrapper from "@/components/modals/ModalWrapper";

interface ExperienceFormProps {
  experience?: UserExperienceType | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ExperienceFormValues) => Promise<void> | void;
  isSaving?: boolean;
}

export const ExperienceForm = ({
  experience,
  isOpen,
  onClose,
  onSave,
  isSaving = false,
}: ExperienceFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceSchema),
    mode: "onChange",
  });

  const isCurrent = watch("isCurrent");

  useEffect(() => {
    if (experience) {
      reset({
        companyName: experience.companyName,
        companyUrl: experience.companyUrl || "",
        companyLogo: experience.companyLogo || "",
        position: experience.position,
        location: experience.location || "",
        startDate: experience.startDate.split("T")[0],
        endDate: experience.endDate?.split("T")[0] || "",
        isCurrent: experience.isCurrent,
        description: experience.description || "",
        techStack: experience.techStack.join(", "),
      });
    } else {
      reset({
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
      });
    }
  }, [experience, reset, isOpen]);

  if (!isOpen) return null;

  return (
    <ModalWrapper
      title="Подтверждение"
      desc={experience ? "Редактировать опыт" : "Добавить компанию"}
      onClose={onClose}
    >
      <div className="w-full">
        <form onSubmit={handleSubmit(onSave)} className="space-y-4">
          {/* Тип записи */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Тип записи
            </label>
            <div className="flex gap-2">
              <label
                className={`flex-1 px-4 py-2.5 rounded-lg border cursor-pointer transition text-center text-sm ${
                  !isCurrent
                    ? "bg-blue-500/20 border-blue-500/30 text-white"
                    : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white"
                }`}
              >
                <input
                  type="radio"
                  value="false"
                  {...register("isCurrent")}
                  className="hidden"
                />
                📜 Прошлый опыт
              </label>
              <label
                className={`flex-1 px-4 py-2.5 rounded-lg border cursor-pointer transition text-center text-sm ${
                  isCurrent
                    ? "bg-green-500/20 border-green-500/30 text-white"
                    : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white"
                }`}
              >
                <input
                  type="radio"
                  value="true"
                  {...register("isCurrent")}
                  className="hidden"
                />
                🟢 Текущая
              </label>
            </div>
          </div>

          {/* Компания */}
          <div className="flex gap-2">
            <PrimaryInput
              label="Название компании *"
              placeholder="Яндекс"
              error={errors.companyName?.message}
              {...register("companyName")}
            />

            {/* URL компании (для логотипа) */}
            <PrimaryInput
              label="Сайт компании"
              placeholder="https://yandex.ru"
              error={errors.companyUrl?.message}
              {...register("companyUrl")}
            />

            {/* Должность */}
            <PrimaryInput
              label="Должность *"
              placeholder="Senior Frontend Developer"
              error={errors.position?.message}
              {...register("position")}
            />

            {/* Локация */}
            <PrimaryInput
              label="Локация"
              placeholder="Москва"
              {...register("location")}
            />
          </div>
          {/* Период */}
          <div className="grid grid-cols-2 gap-3">
            <PrimaryInput
              label="Дата начала *"
              type="date"
              error={errors.startDate?.message}
              {...register("startDate")}
            />
            <PrimaryInput
              label="Дата окончания"
              type="date"
              disabled={isCurrent}
              error={errors.endDate?.message}
              {...register("endDate")}
            />
          </div>

          {/* Описание */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Описание
            </label>
            <textarea
              {...register("description")}
              rows={3}
              placeholder="Что делали, какие задачи решали..."
              className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
            />
          </div>

          {/* Стек */}
          <PrimaryInput
            label="Стек технологий"
            placeholder="React, TypeScript, Node.js"
            {...register("techStack")}
          />

          {/* Кнопки */}
          <div className="flex gap-3 pt-2">
            <PrimaryButton
              type="button"
              variant="gray_800"
              className="flex-1"
              onClick={onClose}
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

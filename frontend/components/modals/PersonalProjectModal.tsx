"use client";
import {
  useCreatePersonalProject,
  useUpdatePersonalProject,
} from "@/api/project/project.hooks";
import { PersonalProjectResponse } from "@/api/project/types";
import {
  DESCRIPTION_MAX,
  PersonalProjectFormValues,
  personalProjectSchema,
  toFormValues,
} from "@/schemas/personal-project.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiSave } from "react-icons/fi";
import ModalWrapper from "./ModalWrapper";
import { PrimaryInput } from "../ui/PrimaryInput";
import { PrimaryButton } from "../ui/PrimaryButton";
import { ModalPropsMap } from "@/contexts/ModalContext";

type Props = ModalPropsMap["personalProjectModal"] & { onClose: () => void };

const PersonalProjectModal = ({ onClose, project }: Props) => {
  
  const createProject = useCreatePersonalProject();
  const updateProject = useUpdatePersonalProject();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<PersonalProjectFormValues>({
    resolver: zodResolver(personalProjectSchema),
    mode: "onTouched",
    defaultValues: toFormValues(project),
  });

  const isEditing = !!project;
  const isBusy =
    isSubmitting || createProject.isPending || updateProject.isPending;
  const descriptionLength = (watch("description") ?? "").length;

  const onSubmit = async (data: PersonalProjectFormValues) => {
    try {
      if (project) {
        await updateProject.mutateAsync({ id: project.id, data });
      } else {
        await createProject.mutateAsync(data);
      }
      onClose();
    } catch {
      // Ошибку уже показал тост из хука. Форму не закрываем: введённое остаётся
    }
  };

  return (
    <ModalWrapper
      title={isEditing ? "Редактировать проект" : "Добавить проект"}
      desc="Покажите работу, которой гордитесь"
      onClose={isBusy ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <PrimaryInput
          label="Название *"
          placeholder="My Awesome Project"
          disabled={isBusy}
          error={errors.name?.message}
          {...register("name")}
        />

        <PrimaryInput
          label="Ссылка на проект *"
          placeholder="my-project.com"
          type="url"
          disabled={isBusy}
          error={errors.url?.message}
          {...register("url")}
        />

        <PrimaryInput
          label="GitHub URL *"
          placeholder="github.com/user/repo"
          type="url"
          disabled={isBusy}
          error={errors.githubUrl?.message}
          {...register("githubUrl")}
        />

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="personal-project-description"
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
            id="personal-project-description"
            rows={3}
            placeholder="О чём проект..."
            disabled={isBusy}
            {...register("description")}
            className={`w-full resize-none rounded-lg border bg-gray-800/50 px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 disabled:opacity-50 ${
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

        <div className="flex gap-3 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            className="flex-1"
            onClick={onClose}
            disabled={isBusy}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton
            type="submit"
            variant="primary"
            className="flex-1"
            disabled={isBusy || (isEditing && !isDirty)}
            loading={isBusy}
          >
            <FiSave className="h-4 w-4" />
            {isEditing ? "Сохранить" : "Добавить"}
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default PersonalProjectModal;
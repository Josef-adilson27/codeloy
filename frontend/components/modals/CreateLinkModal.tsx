"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { FiLink, FiPlusCircle } from "react-icons/fi";
import { PrimaryButton } from "../ui/PrimaryButton";

import { ModalPropsMap } from "@/contexts/ModalContext";
import { UseCreateProjectLink } from "@/api/project/project.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "./ModalWrapper";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";

type Props = ModalPropsMap["createLink"] & { onClose: () => void };

interface CreateLinkFormValues {
  name: string;
  link: string;
}

export const CreateLinkModal = ({ onClose }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateLinkFormValues>({
    mode: "onChange",
    defaultValues: { name: "", link: "" },
  });

  const createProjectLink = UseCreateProjectLink();
  const { activeProject } = useAppUserData();
  const isSubmitting = createProjectLink.isPending;

  if (!activeProject?.id) {
    return null;
  }

  const handleCancel = () => {
    if (isSubmitting) return;
    reset();
    onClose();
  };

  const onSave = async (data: CreateLinkFormValues) => {
    await createProjectLink.mutateAsync({
      projectId: activeProject.id,
      name: data.name.trim(),
      link: data.link.trim(),
    });
    reset();
    onClose();
  };

  return (
    <ModalWrapper
      title="Создать ссылку"
      desc="Добавьте быструю ссылку на ресурс проекта"
      icon={FiLink}
      size="sm"
      disableClose={isSubmitting}
      onClose={handleCancel}
    >
      <form onSubmit={handleSubmit(onSave)} className="space-y-4" noValidate>
        <PrimaryInput
          label="Название кнопки *"
          placeholder="Например: Документация"
          disabled={isSubmitting}
          error={errors.name?.message}
          {...register("name", {
            required: "Введите название ссылки",
            minLength: {
              value: 2,
              message: "Минимум 2 символа",
            },
          })}
        />

        <PrimaryInput
          type="url"
          label="URL ссылки *"
          placeholder="https://example.com"
          disabled={isSubmitting}
          error={errors.link?.message}
          {...register("link", {
            required: "Укажите URL ссылки",
            pattern: {
              value: /^https?:\/\/.+/i,
              message: "Ссылка должна начинаться с http:// или https://",
            },
          })}
        />

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            type="submit"
            variant="primary"
            fullWidth
            disabled={isSubmitting}
            loading={isSubmitting}
          >
            <FiPlusCircle className="w-4 h-4 shrink-0" />
            <span>Сохранить</span>
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default CreateLinkModal;

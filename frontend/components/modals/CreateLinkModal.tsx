import React from "react";
import { PrimaryButton } from "../ui/PrimaryButton";
import { PrimaryInput } from "../ui/PrimaryInput";
import { useForm } from "react-hook-form";
import { FiPlusCircle } from "react-icons/fi";
import { ModalPropsMap, useModal } from "@/contexts/ModalContext";

import { UseCreateProjectLink } from "@/api/project/project.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "./ModalWrapper";
import { MdOutlineClose } from "react-icons/md";

type Props = ModalPropsMap["createTask"] & { onClose: () => void };

export const CreateLinkModal = ({ onClose }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<{
    projectId: string;
    name: string;
    link: string;
  }>({
    mode: "onChange",
  });

  const createProjectLink = UseCreateProjectLink();

  const { activeProject } = useAppUserData();

  if (!activeProject?.id) {
    return null;
  }

  const handleCancel = () => {
    reset();
    onClose();
  };

  const onSave = (data: { name: string; link: string }) => {
    createProjectLink.mutateAsync({
      projectId: activeProject.id,
      ...data,
    });
    onClose();
  };

  return (
    <ModalWrapper title="Создать ссылку" desc="" onClose={onClose}>
      <div className="w-2xl max-w-md">
     
        <form onSubmit={handleSubmit(onSave)} className="space-y-4">
          <PrimaryInput
            label="Название кнопки"
            required
            placeholder="Например: Документация"
            {...register("name")}
          />
          <PrimaryInput
            label="URL ссылки"
            required
            placeholder="https://example.com"
            {...register("link")}
          />

          {/* Form Actions */}
          <div className="flex gap-3 pt-4">
            <PrimaryButton
              variant="gray_800"
              className="w-full"
              onClick={handleCancel}
            >
              <>
                <p>Отмена</p>
              </>
            </PrimaryButton>

            <PrimaryButton
              type="submit"
              variant="primary"
              className=" flex  gap-5"
            >
              <FiPlusCircle className="w-4 h-4" />
              <p>Сохранить</p>
            </PrimaryButton>
          </div>
        </form>
      </div>
    </ModalWrapper>
  );
};

export default CreateLinkModal;

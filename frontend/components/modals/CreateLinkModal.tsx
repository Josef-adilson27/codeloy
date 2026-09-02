import React from "react";
import { PrimaryButton } from "../ui/PrimaryButton";
import { PrimaryInput } from "../ui/PrimaryInput";
import { useForm } from "react-hook-form";
import { FiPlusCircle } from "react-icons/fi";
import { ModalPropsMap, useModal } from "@/contexts/ModalContext";
import { useProjects } from "@/contexts/ProjectContext";
import { UseCreateProjectLink } from "@/api/project/project.hooks";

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

  const { activeProject } = useProjects();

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
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleCancel}
      />

      <div className="relative card-modal animate-fade-zoom unded-lg shadow-xl w-full max-w-md mx-4 p-6 ">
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
    </div>
  );
};

export default CreateLinkModal;

import { useCreateVotingProject } from "@/api/project-votes_api/project_votes.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import {
  DeveloperVotingFormData,
  developerVotingSchema,
} from "@/schemas/voting.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { FiX } from "react-icons/fi";
import ModalWrapper from "../ModalWrapper";

type Props = ModalPropsMap["voting"] & { onClose: () => void };

export const DeveloperVotingModal = ({ onClose }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DeveloperVotingFormData>({
    resolver: zodResolver(developerVotingSchema),
    defaultValues: {
      name: "",
      description: "",
      techStack: "",
    },
  });

  const createVotingProject = useCreateVotingProject();

  const handleFormSubmit = async (data: DeveloperVotingFormData) => {
    createVotingProject.mutateAsync(data);
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <ModalWrapper title="🚀 Предложить проект" desc="" onClose={onClose}>
      <div className=" max-w-2xl w-full mx-4 ">
        {/* Заголовок */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition p-1"
            type="button"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Название */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Название проекта *
            </label>
            <input
              type="text"
              {...register("name")}
              placeholder="Например: Telegram Bot для задач"
              disabled={isSubmitting}
              className={`w-full px-4 py-2.5 bg-gray-800/50 border ${
                errors.name ? "border-red-500" : "border-gray-700"
              } rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition disabled:opacity-50`}
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Описание */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Описание *
              <br />
              <small>
                Не нужно пытатся описать проект в мельчайших деталях. Пишите в
                комментариях.
              </small>
            </label>
            <textarea
              {...register("description")}
              rows={4}
              placeholder="Опишите, что вы хотите  предложить..."
              disabled={isSubmitting}
              className={`w-full px-4 py-2.5 bg-gray-800/50 border ${
                errors.description ? "border-red-500" : "border-gray-700"
              } rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none disabled:opacity-50`}
            />
            {errors.description && (
              <p className="text-red-400 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Стек технологий */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Стек технологий (через запятую)
            </label>
            <input
              type="text"
              {...register("techStack")}
              placeholder="React, TypeScript, Node.js..."
              disabled={isSubmitting}
              className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition disabled:opacity-50"
            />
            {errors.techStack && (
              <p className="text-red-400 text-sm mt-1">
                {errors.techStack.message}
              </p>
            )}
          </div>

          {/* Кнопки */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="flex-1 px-4 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition disabled:opacity-50"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Отправка...
                </>
              ) : (
                "Отправить"
              )}
            </button>
          </div>
        </form>
      </div>
    </ModalWrapper>
  );
};

export default DeveloperVotingModal;

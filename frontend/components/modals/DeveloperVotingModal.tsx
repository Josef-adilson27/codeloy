import { ModalPropsMap } from "@/contexts/ModalContext";
import {
  DeveloperVotingFormData,
  developerVotingSchema,
} from "@/schemas/voting.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { FiX } from "react-icons/fi";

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
      title: "",
      description: "",
      techStack: "",
    },
  });

  const handleFormSubmit = async (data: DeveloperVotingFormData) => {
    console.log(data);
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm">
      <div className="card-modal max-w-2xl w-full mx-4 shadow-2xl animate-fade-zoom">
        {/* Заголовок */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">🚀 Предложить проект</h2>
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
              {...register("title")}
              placeholder="Например: Telegram Bot для задач"
              disabled={isSubmitting}
              className={`w-full px-4 py-2.5 bg-gray-800/50 border ${
                errors.title ? "border-red-500" : "border-gray-700"
              } rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition disabled:opacity-50`}
            />
            {errors.title && (
              <p className="text-red-400 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Описание */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Описание *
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
    </div>
  );
};

export default DeveloperVotingModal;

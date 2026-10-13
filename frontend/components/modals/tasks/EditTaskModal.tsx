"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiSave } from "react-icons/fi";
import { MdOutlineClose } from "react-icons/md";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useTask, useUpdateTask } from "@/api/taskboard/taskboard.hooks";
import {
  projectTaskEditSchema,
  TaskEditFormData,
} from "@/schemas/projectTaskCreate.schema";
import { PrimaryInput } from "@/components/ui/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/PrimaryTextarea";
import { PrimarySelectInput } from "@/components/ui/PrimarySelect";
import {
  TASK_AREA_OPTIONS,
  TASK_STATUS_OPTIONS,
  TASK_TYPE_OPTIONS,
} from "@/api/taskboard/types";
import { AssigneeSelect } from "./CreateTaskModal";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import ModalWrapper from "../ModalWrapper";

type Props = { taskId: string; onClose: () => void };

export const EditTaskModal = ({ taskId, onClose }: Props) => {
  const { activeProject } = useAppUserData();
  const projectId = activeProject?.id ?? "";

  const { data: task, isLoading } = useTask(taskId);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<TaskEditFormData>({
    resolver: zodResolver(projectTaskEditSchema),
  });

  useEffect(() => {
    if (!task) return;

    reset({
      title: task.title,
      description: task.description,
      priority: task.priority,
      area: task.area,
      type: task.type,
      status: task.status,
      assigneeId: task.assignee?.user.id ?? null,
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : undefined,
    });
  }, [task?.id, reset]);

  const updateTask = useUpdateTask(taskId, projectId);

  const onSubmit = async (data: TaskEditFormData) => {
    await updateTask.mutateAsync({
      ...data,
      assigneeId: data.assigneeId ?? null,
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined,
    });
    onClose();
  };

  if (isLoading || !task) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <div className="relative">
          <span className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin inline-block" />
        </div>
      </div>
    );
  }

  return (
    <ModalWrapper title="Редактирование задачи" icon={FiSave} onClose={onClose}>
      <div className="w-3xl max-w-5xl">
        {/* Form — та же структура, что у CreateTaskModal */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <PrimaryInput
                label="Название задачи"
                placeholder="Введите название задачи..."
                error={errors.title?.message}
                {...register("title")}
              />
              <PrimaryTextarea
                label="Описание"
                placeholder="Опишите задачу подробнее..."
                error={errors.description?.message}
                className="h-full min-h-[160px]"
                {...register("description")}
              />
            </div>

            <div className="space-y-5">
              <PrimarySelectInput
                label="Область задачи"
                options={TASK_AREA_OPTIONS}
                {...register("area")}
              />
              <PrimarySelectInput
                label="Тип задачи"
                options={TASK_TYPE_OPTIONS}
                {...register("type")}
              />
              <PrimarySelectInput
                label="Статус задачи"
                options={TASK_STATUS_OPTIONS}
                {...register("status")}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6 pt-5 border-t border-gray-800/50">
            <PrimaryButton
              variant="gray_800"
              className="flex-1"
              type="button"
              onClick={onClose}
            >
              Отмена
            </PrimaryButton>
            <PrimaryButton
              variant="primary"
              className="flex-1"
              type="submit"
              disabled={updateTask.isPending}
              loading={updateTask.isPending}
            >
              <FiSave className="w-4 h-4" />
              Сохранить изменения
            </PrimaryButton>
          </div>
        </form>
      </div>
    </ModalWrapper>
  );
};

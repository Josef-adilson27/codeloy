import React, { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner"; // или ваша библиотека уведомлений
import { LuListChecks } from "react-icons/lu";
import { MdOutlineClose } from "react-icons/md";
import { FiFile, FiFlag, FiSearch, FiUser, FiX } from "react-icons/fi";
import { FaPlusCircle } from "react-icons/fa";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  TASK_AREA_OPTIONS,
  TASK_STATUS_OPTIONS,
  TaskPriority,
} from "@/api/taskboard/types";
import {
  projectTaskCreateSchema,
  TaskFormData,
} from "@/schemas/projectTaskCreate.schema";
import { useCreateTask, useUpdateTask } from "@/api/taskboard/taskboard.hooks";
import { PrimaryButton } from "../../ui/PrimaryButton";
import { PrimaryInput } from "../../ui/PrimaryInput";

import { PrimaryTextarea } from "../../ui/PrimaryTextarea";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { ProjectParticipant } from "@/api/project/types";
import { getRoleLabel } from "../../project_chat/utils/utils";
import ModalWrapper from "../ModalWrapper";
import { PrimarySelectInput } from "@/components/ui/inputs/PrimarySelectInput";
import { AssigneeSelect } from "@/components/common/AssigneeSelect";

const PRIORITIES: {
  value: TaskPriority;
  label: string;
  color: string;
  bg: string;
  border: string;
}[] = [
  {
    value: "LOW",
    label: "Низкий",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
  },
  {
    value: "MEDIUM" as TaskPriority,
    label: "Средний",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
  },
  {
    value: "HIGH" as TaskPriority,
    label: "Высокий",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
  },
  {
    value: "URGENT" as TaskPriority,
    label: "Срочный",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
  },
];

type Props = ModalPropsMap["createTask"] & { onClose: () => void };

const TASK_AREA_OPTIONS_WITHOUT_ALL = TASK_AREA_OPTIONS.filter(
  (option) => !["ALL"].includes(option.value),
);

export const TASK_STATUS_OPTIONS_BACKLOG_TODO = TASK_STATUS_OPTIONS.filter(
  (option) => ["BACKLOG", "TODO"].includes(option.value),
);

export const CreateTaskModal = ({ onClose }: Props) => {
  const { activeProject } = useAppUserData();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(projectTaskCreateSchema),
    defaultValues: {
      priority: "MEDIUM",
    },
  });

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      toast.error("Пожалуйста, исправьте ошибки в форме");
    }
  }, [errors]);

  const createTask = useCreateTask(activeProject?.id ?? "");
  const priorityValue = watch("priority");

  const handleFormSubmit = async (data: TaskFormData) => {
    try {
      await createTask.mutateAsync({
        ...data,
        assigneeId: data.assigneeId ?? null,
      });
      reset();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ModalWrapper title="Создание задачи" icon={FiFile} onClose={onClose}>
      <div className="w-full max-w-5xl">
        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col justify-between gap-3">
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

            {/* Правая колонка */}
            <div className="space-y-5">
              {/* Приоритет */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                  <FiFlag className="w-4 h-4" />
                  Приоритет
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PRIORITIES.map((priority) => (
                    <button
                      key={priority.value}
                      type="button"
                      onClick={() => setValue("priority", priority.value)}
                      className={`
                        px-3 py-2 rounded-lg text-sm font-medium transition-all
                        ${
                          priorityValue === priority.value
                            ? `${priority.bg} ${priority.color} border${priority.border}`
                            : "bg-gray-800/50 text-gray-400 hover:bg-gray-800 border border-transparent"
                        }
                      `}
                    >
                      {priority.label}
                    </button>
                  ))}
                </div>
              </div>

              <PrimarySelectInput
                label="Область задачи"
                options={TASK_AREA_OPTIONS_WITHOUT_ALL}
                {...register("area")}
              />

              <PrimarySelectInput
                label="Статус задачи"
                options={TASK_STATUS_OPTIONS_BACKLOG_TODO}
                {...register("status")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5 pt-5 border-t border-gray-800/50">
            <Controller
              name="assigneeId"
              control={control}
              render={({ field }) => (
                <AssigneeSelect
                  participants={activeProject?.participants}
                  value={field.value ?? null}
                  onChange={field.onChange}
                  error={errors.assigneeId?.message}
                />
              )}
            />

            <PrimaryInput
              label="Срок выполнения"
              type="date"
              error={errors.dueDate?.message}
              {...register("dueDate")}
            />
          </div>

          {/* Кнопки действий */}
          <div className="flex gap-3 mt-6 pt-5 border-t border-gray-800/50">
            <PrimaryButton
              variant="gray_800"
              className="flex-1"
              type="button"
              onClick={onClose}
            >
              Отмена
            </PrimaryButton>

            <PrimaryButton variant="primary" className="flex-1" type="submit">
              <FaPlusCircle className="w-4 h-4" />
              Создать задачу
            </PrimaryButton>
          </div>
        </form>
      </div>
    </ModalWrapper>
  );
};

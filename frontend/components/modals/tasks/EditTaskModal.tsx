"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiCompass, FiLayers, FiSave } from "react-icons/fi";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useTask, useUpdateTask } from "@/api/taskboard/taskboard.hooks";
import {
  projectTaskEditSchema,
  TaskEditFormData,
} from "@/schemas/projectTaskCreate.schema";

import {
  TASK_AREA_OPTIONS,
  TASK_STATUS_OPTIONS,
} from "@/api/taskboard/types";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import ModalWrapper from "../ModalWrapper";

import { AreaIcon } from "@/components/ui/areas/AreaIcon";
import UniversalSelect, { UniversalSelectOption } from "@/components/ui/selects/PrimarySearchSelect";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";

type Props = { taskId: string; onClose: () => void };

const TASK_AREA_SELECT_OPTIONS: UniversalSelectOption[] = TASK_AREA_OPTIONS.filter(
  (option) => option.value !== "ALL",
).map((option) => ({
  value: option.value,
  label: option.label,
  icon: <AreaIcon area={option.value} size={14} />,
}));

const TASK_STATUS_SELECT_OPTIONS: UniversalSelectOption[] =
  TASK_STATUS_OPTIONS.map((option) => ({
    value: option.value,
    label: option.label,
  }));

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
      status: task.status,
      area: task.area,
      assigneeId: task.assignee?.user.id ?? null,
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : undefined,
    });
  }, [task, reset]);

  const updateTask = useUpdateTask(taskId, projectId);
  const isSubmitting = updateTask.isPending;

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
      <ModalWrapper
        title="Редактирование задачи"
        icon={FiSave}
        size="xl"
        onClose={onClose}
      >
        <div className="flex items-center justify-center py-12">
          <span className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin inline-block" />
        </div>
      </ModalWrapper>
    );
  }

  return (
    <ModalWrapper
      title="Редактирование задачи"
      desc="Обновите параметры, область или статус задачи"
      icon={FiSave}
      size="xl"
      disableClose={isSubmitting}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="flex flex-col gap-4">
            <PrimaryInput
              label="Название задачи *"
              placeholder="Введите название задачи..."
              disabled={isSubmitting}
              error={errors.title?.message}
              {...register("title")}
            />
            <PrimaryTextarea
              label="Описание *"
              placeholder="Опишите задачу подробнее..."
              disabled={isSubmitting}
              error={errors.description?.message}
              rows={5}
              className="min-h-[140px]"
              {...register("description")}
            />
          </div>

          <div className="space-y-4">
            <Controller
              name="area"
              control={control}
              render={({ field }) => (
                <UniversalSelect
                  variant="form"
                  searchable
                  label="Область задачи"
                  labelIcon={<FiCompass className="w-4 h-4" />}
                  placeholder="Выберите область"
                  searchPlaceholder="Поиск области..."
                  options={TASK_AREA_SELECT_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                  disabled={isSubmitting}
                  error={errors.area?.message}
                />
              )}
            />

            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <UniversalSelect
                  variant="form"
                  label="Статус задачи"
                  labelIcon={<FiLayers className="w-4 h-4" />}
                  placeholder="Выберите статус"
                  options={TASK_STATUS_SELECT_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                  disabled={isSubmitting}
                  error={errors.status?.message}
                />
              )}
            />
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-4 border-t border-gray-800/70">
          <PrimaryButton
            variant="gray_800"
            fullWidth
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
          >
            Отмена
          </PrimaryButton>
          <PrimaryButton
            variant="primary"
            fullWidth
            type="submit"
            disabled={isSubmitting}
            loading={isSubmitting}
          >
            <FiSave className="w-4 h-4 shrink-0" />
            <span>Сохранить изменения</span>
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

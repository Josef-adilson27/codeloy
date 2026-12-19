"use client";

import React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  FiCalendar,
  FiCompass,
  FiFile,
  FiFlag,
  FiLayers,
} from "react-icons/fi";
import { FaPlusCircle } from "react-icons/fa";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  TASK_AREA_OPTIONS,
  TASK_STATUS_OPTIONS,
  TaskArea,
  TaskDifficulty,
  TaskPriority,
} from "@/api/taskboard/types";
import { difficultyConfig } from "@/components/task_board/taskCard/card.config";
import {
  projectTaskCreateSchema,
  TaskFormDataValues,
} from "@/schemas/projectTaskCreate.schema";
import { useCreateTask } from "@/api/taskboard/taskboard.hooks";
import { PrimaryButton } from "../../ui/PrimaryButton";

import { ModalPropsMap } from "@/contexts/ModalContext";
import ModalWrapper from "../ModalWrapper";
import { AssigneeTeamSelect } from "@/components/task_board/AssigneeTeamSelect";

import { AreaIcon } from "@/components/ui/areas/AreaIcon";
import { UniversalSelectOption } from "@/components/ui/selects/PrimarySearchSelect";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";
import PrimarySelect from "@/components/ui/selects/PrimaryComboBox";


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
    bg: "bg-blue-500/15",
    border: "border-blue-500/40",
  },
  {
    value: "MEDIUM",
    label: "Средний",
    color: "text-yellow-400",
    bg: "bg-yellow-500/15",
    border: "border-yellow-500/40",
  },
  {
    value: "HIGH",
    label: "Высокий",
    color: "text-orange-400",
    bg: "bg-orange-500/15",
    border: "border-orange-500/40",
  },
  {
    value: "URGENT",
    label: "Срочный",
    color: "text-red-400",
    bg: "bg-red-500/15",
    border: "border-red-500/40",
  },
];

const DIFFICULTIES: TaskDifficulty[] = ["EASY", "MEDIUM", "HIGH", "EXPERT"];

type Props = ModalPropsMap["createTask"] & { onClose: () => void };

const TASK_AREA_SELECT_OPTIONS: UniversalSelectOption[] =
  TASK_AREA_OPTIONS.filter((option) => option.value !== "ALL").map(
    (option) => ({
      value: option.value,
      label: option.label,
      icon: <AreaIcon area={option.value} size={14} />,
    }),
  );

const TASK_STATUS_SELECT_OPTIONS: UniversalSelectOption[] =
  TASK_STATUS_OPTIONS.filter((option) =>
    ["BACKLOG", "TODO"].includes(option.value),
  ).map((option) => ({
    value: option.value,
    label: option.label,
  }));

export const CreateTaskModal = ({ defaultArea, onClose }: Props) => {
  const { activeProject } = useAppUserData();

  const initialArea = TASK_AREA_SELECT_OPTIONS.some(
    (opt) => opt.value === defaultArea,
  )
    ? (defaultArea as TaskArea)
    : (TASK_AREA_SELECT_OPTIONS[0].value as TaskArea);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    reset,
    formState: { errors },
  } = useForm<TaskFormDataValues>({
    resolver: zodResolver(projectTaskCreateSchema),
    defaultValues: {
      priority: "MEDIUM",
      difficulty: "MEDIUM",
      status: "TODO",
      area: initialArea,
    },
  });

  const createTask = useCreateTask(activeProject?.id ?? "");
  const isSubmitting = createTask.isPending;
  const priorityValue = watch("priority");
  const difficultyValue = watch("difficulty");

  const handleFormSubmit = async (data: TaskFormDataValues) => {
    await createTask.mutateAsync({
      ...data,
      assigneeId: data.assigneeId ?? null,
    });
    reset();
    onClose();
  };

  const handleInvalid = () => {
    toast.error("Пожалуйста, исправьте ошибки в форме");
  };

  return (
    <ModalWrapper
      title="Создание задачи"
      desc="Опишите задачу, выберите приоритет, область и исполнителя"
      icon={FiFile}
      size="xl"
      disableClose={isSubmitting}
      onClose={onClose}
    >
      <form
        onSubmit={handleSubmit(handleFormSubmit, handleInvalid)}
        className="space-y-5"
        noValidate
      >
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
              maxLength={500}
              showCharCount
              value={watch("description") ?? ""}
              error={errors.description?.message}
              rows={6}
              className="min-h-[150px]"
              {...register("description")}
            />
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-1.5 pl-0.5 flex items-center gap-1.5">
                <FiFlag className="w-4 h-4 text-gray-400" />
                <span>Приоритет</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PRIORITIES.map((priority) => (
                  <button
                    key={priority.value}
                    type="button"
                    disabled={isSubmitting}
                    onClick={() =>
                      setValue("priority", priority.value, {
                        shouldValidate: true,
                      })
                    }
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-sm font-medium border transition-all cursor-pointer disabled:opacity-50 ${
                      priorityValue === priority.value
                        ? `${priority.bg} ${priority.color} ${priority.border}`
                        : "bg-gray-800/50 text-gray-400 hover:bg-gray-800 hover:text-gray-200 border-gray-700/60"
                    }`}
                  >
                    {priority.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 mb-1.5 pl-0.5 flex items-center gap-1.5">
                <FiLayers className="w-4 h-4 text-gray-400" />
                <span>Сложность</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {DIFFICULTIES.map((level) => {
                  const cfg = difficultyConfig[level];
                  const isActive = difficultyValue === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      disabled={isSubmitting}
                      onClick={() =>
                        setValue("difficulty", level, {
                          shouldValidate: true,
                        })
                      }
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-sm font-medium border transition-all cursor-pointer disabled:opacity-50 flex items-center justify-between gap-2 ${
                        isActive
                          ? `${cfg.bg} ${cfg.color} ${cfg.border}`
                          : "bg-gray-800/50 text-gray-400 hover:bg-gray-800 hover:text-gray-200 border-gray-700/60"
                      }`}
                    >
                      <span>{cfg.label}</span>
                      <span className="text-xs opacity-70 tabular-nums">
                        {cfg.points} SP
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <PrimarySelect
              data={TASK_AREA_SELECT_OPTIONS}
              value={watch()}
              onChange={(partial) => {
                setValue("area", partial.area as TaskFormDataValues["area"], {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }}
              fieldName="area"
              placeholder="Область"
              className="flex-1"
            />
            <PrimarySelect
              data={TASK_STATUS_SELECT_OPTIONS}
              value={watch()}
              onChange={(partial) => {
                setValue(
                  "status",
                  partial.status as TaskFormDataValues["status"],
                  {
                    shouldValidate: true,
                    shouldDirty: true,
                  },
                );
              }}
              fieldName="status"
              placeholder="Статус"
              className="flex-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-800/70">
          <Controller
            name="assigneeId"
            control={control}
            render={({ field }) => (
              <AssigneeTeamSelect
                participants={activeProject?.participants}
                value={field.value ?? null}
                onChange={field.onChange}
                error={errors.assigneeId?.message}
              />
            )}
          />

          <PrimaryInput
            label="Срок выполнения"
            labelIcon={<FiCalendar className="w-4 h-4" />}
            type="date"
            disabled={isSubmitting}
            error={errors.dueDate?.message}
            {...register("dueDate")}
          />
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
            <FaPlusCircle className="w-4 h-4 shrink-0" />
            <span>Создать задачу</span>
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

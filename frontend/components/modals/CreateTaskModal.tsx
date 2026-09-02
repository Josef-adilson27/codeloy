"use client";

import { PrimaryButton } from "../ui/PrimaryButton";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  projectTaskCreateSchema,
  TaskFormData,
} from "@/schemas/projectTaskCreate.schema";
import { PrimaryInput } from "../ui/PrimaryInput";
import { PrimaryTextarea } from "../ui/PrimaryTextarea";
import { LuListChecks } from "react-icons/lu";
import { MdOutlineClose } from "react-icons/md";
import { FiFlag } from "react-icons/fi";
import { FaPlusCircle } from "react-icons/fa";
import { ModalPropsMap, useModal } from "@/contexts/ModalContext";
import {  TaskArea, TaskStatus } from "@/types/project";
import { PrimarySelectInput } from "../ui/PrimarySelect";
import { toast } from "sonner";
import { useEffect } from "react";

export const TASK_AREA_OPTIONS: { value: TaskArea; label: string }[] = [
  { value: "Frontend", label: "Frontend" },
  { value: "Mobile", label: "Mobile" },
  { value: "Desktop", label: "Desktop" },
  { value: "SPA", label: "SPA" },
  { value: "PWA", label: "PWA" },
  { value: "UI/UX", label: "UI/UX" },
  { value: "Backend", label: "Backend" },
  { value: "DevOps", label: "DevOps" },
  { value: "Cloud", label: "Cloud" },
  { value: "CI/CD", label: "CI/CD" },
  { value: "Security", label: "Security" },
  { value: "AI", label: "AI" },
  { value: "MachineLearning", label: "Machine Learning" },
  { value: "DataScience", label: "Data Science" },
  { value: "BigData", label: "Big Data" },
  { value: "Analytics", label: "Analytics" },
  { value: "GameDev", label: "Game Dev" },
  { value: "QA", label: "QA" },
  { value: "Automation", label: "Automation" },
  { value: "Blockchain", label: "Blockchain" },
];

const TASK_STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
];

const TASK_TYPE_OPTIONS: {
  value: "bug" | "task" | "epic" | "research";
  label: string;
}[] = [
  { value: "bug", label: "Bug" },
  { value: "task", label: "Task" },
  { value: "epic", label: "Epic" },
  { value: "research", label: "Research" },
];

type Props = ModalPropsMap["createTask"] & { onClose: () => void };

export const CreateTaskModal = ({  onClose }: Props) => {
  
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectTaskCreateSchema),
  });

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      toast.error("Пожалуйста, исправьте ошибки в форме");
    }
  }, [errors]);

  const priorityValue = watch("priority");

  const handleFormSubmit = (data: TaskFormData) => {
    console.log({
      priorityValue,
      ...data,
    });
    // reset();
    // closeModal("createTask");
  };

  const priorities = [
    {
      value: "low",
      label: "Низкий",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
    },
    {
      value: "medium",
      label: "Средний",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/30",
    },
    {
      value: "high",
      label: "Высокий",
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
    },
    {
      value: "urgent",
      label: "Срочный",
      color: "text-red-400",
      bg: "bg-red-500/10",
      border: "border-red-500/30",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0  backdrop-blur-sm transition-opacity" />

      {/* Modal Content */}
      <div className="relative card-modal w-full max-w-5xl animate-fade-zoom card-primary-gradient overflow-hidden">
        {/* Заголовок */}
        <div className="flex items-center justify-between p-6 border-b  t">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10">
              <LuListChecks className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">
                Создание задачи
              </h2>
              <p className="text-sm text-gray-400 mt-0.5">
                Заполните информацию о задаче
              </p>
            </div>
          </div>
          <PrimaryButton
            title="close button"
            onClick={() => {
              onClose();
              reset();
            }}
          >
            <MdOutlineClose className="w-5 h-5" />
          </PrimaryButton>
        </div>

        {/* Форма */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Левая колонка */}
            <div className=" flex flex-col justify-between gap-3">
              {/* Название задачи */}
              <PrimaryInput
                label="Название задачи"
                placeholder="Введите название задачи..."
                error={errors.title?.message}
                {...register("title")}
              />

              {/* Описание */}
              <PrimaryTextarea
                label="Описание"
                placeholder="Опишите задачу подробнее..."
                error={errors.description?.message}
                className="h-full"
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
                  {priorities.map((priority) => (
                    <button
                      key={priority.value}
                      type="button"
                      onClick={() =>
                        setValue(
                          "priority",
                          priority.value as
                            | "low"
                            | "medium"
                            | "high"
                            | "urgent",
                        )
                      }
                      className={`
                        px-3 py-2 rounded-lg text-sm font-medium transition-all
                        ${
                          priorityValue === priority.value
                            ? `${priority.bg} ${priority.color} border ${priority.border}`
                            : "bg-gray-800/50 text-gray-400 hover:bg-gray-800 border border-transparent"
                        }
                      `}
                    >
                      {priority.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Технологии */}
              <PrimaryInput
                label="Технологии (опционально)"
                placeholder="React, TypeScript, Next.js..."
                error={errors.technologies?.message}
                {...register("technologies")}
              />
              <PrimarySelectInput
                label="Область задачи"
                options={TASK_AREA_OPTIONS}
                {...register("area")}
              />
              <PrimarySelectInput
                label="Область задачи"
                options={TASK_TYPE_OPTIONS}
                {...register("type")}
              />
              <PrimarySelectInput
                label="Статус задачи"
                options={TASK_STATUS_OPTIONS}
                {...register("status")}
              />
              {/* Ссылки */}
              <PrimaryInput
                label="Ссылки (опционально)"
                placeholder="https://github.com/..."
                error={errors.links?.message}
                {...register("links")}
              />
            </div>
          </div>

          {/* Дополнительные поля (на всю ширину) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5 pt-5 border-t border-gray-800/50">
            <PrimaryInput
              label="Исполнитель (опционально)"
              placeholder="Кто будет выполнять..."
              error={errors.assignee?.message}
              {...register("assignee")}
            />

            <PrimaryInput
              label="Срок выполнения"
              type="date"
              error={errors.dueDate?.message}
              {...register("dueDate")}
            />

            <PrimaryInput
              label="Оценка времени (часы)"
              type="number"
              placeholder="2.5"
              step="0.5"
              min="0"
              error={errors.estimatedHours?.message}
              {...register("estimatedHours")}
            />
          </div>

          {/* Кнопки действий */}
          <div className="flex gap-3 mt-6 pt-5 border-t border-gray-800/50">
            <PrimaryButton variant="gray_800" className="flex-1" type="button">
              Отмена
            </PrimaryButton>

            <PrimaryButton variant="primary" className="flex-1" type="submit">
              <FaPlusCircle className="w-4 h-4" />
              Создать задачу
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
};

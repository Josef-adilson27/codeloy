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
  CreateTask,
  TASK_AREA_OPTIONS,
  TASK_STATUS_OPTIONS,
  TASK_TYPE_OPTIONS,
  TaskPriority,
} from "@/api/taskboard/types";
import {
  projectTaskCreateSchema,
  TaskFormData,
} from "@/schemas/projectTaskCreate.schema";
import { useCreateTask, useUpdateTask } from "@/api/taskboard/taskboard.hooks";
import { PrimaryButton } from "../../ui/PrimaryButton";
import { PrimaryInput } from "../../ui/PrimaryInput";
import { PrimarySelectInput } from "../../ui/PrimarySelect";
import { PrimaryTextarea } from "../../ui/PrimaryTextarea";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { ProjectParticipant } from "@/api/project/types";
import { getRoleLabel } from "../../project_chat/utils/utils";
import ModalWrapper from "../ModalWrapper";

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
    <ModalWrapper  title="Создание задачи"  icon={FiFile} onClose={onClose}>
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

          {/* Дополнительные поля */}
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

interface AssigneeSelectProps {
  participants: ProjectParticipant[] | undefined;
  value: string | null;
  onChange: (userId: string | null) => void;
  error?: string;
}

export const AssigneeSelect = ({
  participants,
  value,
  onChange,
  error,
}: AssigneeSelectProps) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Активные участники (исключаем LEFT / KICKEDOUT)
  const activeParticipants = useMemo(
    () => (participants ?? []).filter((p) => p.status === "ACTIVE" && p.user),
    [participants],
  );

  // Выбранный участник (по userId)
  const selected = useMemo(
    () => activeParticipants.find((p) => p.userId === value) ?? null,
    [activeParticipants, value],
  );

  // Фильтр по имени
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeParticipants;
    return activeParticipants.filter((p) =>
      p.user.name.toLowerCase().includes(q),
    );
  }, [activeParticipants, query]);

  // Закрытие по клику вне
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (userId: string) => {
    onChange(userId);
    setQuery("");
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
    setQuery("");
  };

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
        <FiUser className="w-4 h-4" />
        Исполнитель
        <span className="text-gray-500 font-normal">(опционально)</span>
      </label>

      {/* Выбранный участник или инпут с поиском */}
      {selected ? (
        <div className="flex items-center gap-2 bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2">
          <img
            src={selected.user.avatar || "/default-avatar.png"}
            alt={selected.user.name}
            className="w-7 h-7 rounded-full object-cover border border-gray-600"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white truncate">{selected.user.name}</p>
            <p className="text-[10px] text-gray-500">
              {getRoleLabel(selected.role)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="p-1 rounded-md text-gray-500 hover:text-white hover:bg-gray-700/50 transition"
            aria-label="Сбросить исполнителя"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Выбрать из команды..."
            className={`
              w-full bg-gray-800/50 border rounded-lg
              pl-10 pr-3 py-2.5 text-sm text-white
              placeholder:text-gray-500
              focus:outline-none transition
              ${
                error
                  ? "border-red-500/60 focus:border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }
            `}
          />
        </div>
      )}

      {isOpen && !selected && (
        <div className="absolute z-20 mt-1 w-full bg-gray-900/95 border border-gray-700/60 rounded-lg shadow-xl backdrop-blur-md max-h-64 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-3 text-xs text-gray-500 text-center">
              {activeParticipants.length === 0
                ? "В команде нет активных участников"
                : "Никого не найдено"}
            </div>
          ) : (
            filtered.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelect(p.userId)}
                className="
                  w-full flex items-center gap-3 px-3 py-2.5
                  hover:bg-blue-950/40 transition text-left
                "
              >
                <img
                  src={p.user.avatar || "/default-avatar.png"}
                  alt={p.user.name}
                  className="w-8 h-8 rounded-full object-cover border border-gray-700"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200 truncate">
                    {p.user.name}
                  </p>
                  <p className="text-[10px] text-gray-500">
                    {getRoleLabel(p.role)}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
};

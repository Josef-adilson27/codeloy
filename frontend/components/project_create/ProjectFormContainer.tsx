"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiCheckCircle,
  FiCode,
  FiLayers,
  FiSave,
  FiUsers,
  FiX,
} from "react-icons/fi";

import { DeveloperRoleReqiuredForProject } from "@/api/project/types";
import {
  CreateProjectSchema,
  ProjectCreateFormData,
} from "@/schemas/project.schema";
import { PrimaryButton } from "../ui/PrimaryButton";

import { AreaIcon } from "../ui/areas/AreaIcon";

import { QUICK_TECH_SUGGESTIONS } from "./constants";

import { MarkdownEditor } from "./MarkdownEditor";
import { DeveloperRolesCreator } from "./requireRolesCreate/DeveloperRolesCreator";
import { getAreaLabel, PROJECT_AREA_OPTIONS } from "@/constants/areas";
import UniversalSelect, {
  UniversalSelectOption,
} from "../ui/selects/PrimarySearchSelect";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";

export interface ProjectFormInitialValues {
  name: string;
  description: string;
  techStack: string;
  area: string;
  githubUrl: string;
  liveUrl: string;
  requiredRoles: DeveloperRoleReqiuredForProject[];
}

interface ProjectFormContainerProps {
  mode: "create" | "edit";
  initialValues?: ProjectFormInitialValues;
  isSubmitting: boolean;
  activeProjectsCount?: number;
  maxActiveProjects?: number;
  onSubmitProject: (payload: ProjectFormInitialValues) => Promise<void>;
}

const DEFAULT_VALUES: ProjectFormInitialValues = {
  name: "",
  description: "",
  techStack: "",
  area: PROJECT_AREA_OPTIONS[0].value,
  githubUrl: "",
  liveUrl: "",
  requiredRoles: [],
};

const parseTechTags = (value: string): string[] => {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of value.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(trimmed);
  }
  return result;
};

export const ProjectFormContainer = ({
  mode,
  initialValues,
  isSubmitting,
  activeProjectsCount = 0,
  maxActiveProjects = 3,
  onSubmitProject,
}: ProjectFormContainerProps) => {
  const router = useRouter();
  const isCreateMode = mode === "create";
  const canCreateProject =
    !isCreateMode || activeProjectsCount < maxActiveProjects;

  const resolvedInitial = useMemo<ProjectFormInitialValues>(
    () => initialValues ?? DEFAULT_VALUES,
    [initialValues],
  );

  const resolvedAreaOptions = useMemo<UniversalSelectOption[]>(() => {
    const baseOptions: UniversalSelectOption[] = PROJECT_AREA_OPTIONS.map(
      (opt) => ({
        value: opt.value,
        label: opt.label,
        icon: (
          <AreaIcon
            area={opt.icon ? { name: opt.value, icon: opt.icon } : opt.value}
            size={14}
          />
        ),
      }),
    );

    const currentArea = resolvedInitial.area?.trim();
    if (!currentArea) return baseOptions;
    const exists = PROJECT_AREA_OPTIONS.some(
      (opt) => opt.value.toLowerCase() === currentArea.toLowerCase(),
    );
    return exists
      ? baseOptions
      : [
          {
            value: currentArea,
            label: getAreaLabel(currentArea),
            icon: <AreaIcon area={currentArea} size={14} />,
          },
          ...baseOptions,
        ];
  }, [resolvedInitial.area]);

  const [roles, setRoles] = useState<DeveloperRoleReqiuredForProject[]>(
    resolvedInitial.requiredRoles,
  );

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProjectCreateFormData>({
    resolver: zodResolver(CreateProjectSchema),
    mode: "onChange",
    defaultValues: resolvedInitial,
    values: resolvedInitial,
    resetOptions: {
      keepDirtyValues: true,
    },
  });

  useEffect(() => {
    setRoles(resolvedInitial.requiredRoles);
  }, [resolvedInitial.requiredRoles]);

  const nameValue = watch("name") ?? "";
  const areaValue = watch("area") ?? "";
  const techStackValue = watch("techStack") ?? "";
  const githubUrlValue = watch("githubUrl") ?? "";
  const descriptionValue = watch("description") ?? "";

  const parsedTechTags = useMemo(
    () => parseTechTags(techStackValue),
    [techStackValue],
  );

  const handleToggleQuickTech = (tech: string) => {
    const lower = tech.toLowerCase();
    const exists = parsedTechTags.some((item) => item.toLowerCase() === lower);
    const nextTags = exists
      ? parsedTechTags.filter((item) => item.toLowerCase() !== lower)
      : [...parsedTechTags, tech];
    setValue("techStack", nextTags.join(", "), {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleSaveRequiredRoles = (
    savedRoles: DeveloperRoleReqiuredForProject[],
  ) => {
    setRoles(savedRoles);
    setValue("requiredRoles", savedRoles, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = async (data: ProjectCreateFormData) => {
    if (!canCreateProject) {
      toast.error(
        `Достигнут лимит в ${maxActiveProjects} активных проекта. Завершите или удалите один из существующих.`,
      );
      return;
    }

    await onSubmitProject({
      name: data.name.trim(),
      description: data.description.trim(),
      techStack: data.techStack.trim(),
      area: data.area.trim(),
      githubUrl: data.githubUrl.trim(),
      liveUrl: (data.liveUrl ?? "").trim(),
      requiredRoles: roles,
    });
  };

  const onInvalid = () => {
    toast.error("Проверьте корректность заполнения обязательных полей");
  };

  const totalSeats = roles.reduce((sum, role) => sum + role.count, 0);

  const checklist = [
    {
      label: "Название (от 3 символов)",
      done: nameValue.trim().length >= 3 && !errors.name,
    },
    {
      label: "Область разработки",
      done: areaValue.trim().length > 0 && !errors.area,
    },
    {
      label: "Стек технологий",
      done: parsedTechTags.length > 0 && !errors.techStack,
    },
    {
      label: "Ссылка на GitHub",
      done: githubUrlValue.trim().length > 0 && !errors.githubUrl,
    },
    {
      label: "Описание (от 10 символов)",
      done: descriptionValue.trim().length >= 10 && !errors.description,
    },
    {
      label: "Минимум 1 роль в команде",
      done: roles.length > 0 && !errors.requiredRoles,
    },
  ];

  const completedSteps = checklist.filter((item) => item.done).length;

  return (
    <div className="w-full  mx-auto space-y-6">
      {/* Навигация и заголовок */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/20 shrink-0">
              <FiCode className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {isCreateMode
                  ? "Создание нового проекта"
                  : "Редактирование проекта"}
              </h1>
              <p className="text-sm text-gray-400 mt-0.5">
                {isCreateMode
                  ? "Опишите идею, технологический стек и роли для команды."
                  : "Обновите данные проекта и состав требуемых ролей."}
              </p>
            </div>
          </div>
        </div>

        {isCreateMode && (
          <div className="card-primary px-4 py-3 flex items-center gap-3 self-start sm:self-auto">
            <div className="text-xs text-gray-400">
              Активные проекты:{" "}
              <span className="text-white font-semibold tabular-nums">
                {activeProjectsCount}
              </span>
              <span className="text-gray-500 tabular-nums">
                {" "}
                / {maxActiveProjects}
              </span>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`w-5 h-1.5 rounded-sm transition-colors ${
                    step <= activeProjectsCount ? "bg-blue-500" : "bg-gray-700"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Предупреждение о лимите активных проектов */}
      {!canCreateProject && (
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3">
          <FiAlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-300">
            Вы достигли лимита в {maxActiveProjects} активных проекта. Чтобы
            создать новый проект, завершите или удалите один из существующих.
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Основная колонка формы */}
        <div className="lg:col-span-8 space-y-6">
          <section className="card-primary p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <FiLayers className="w-4 h-4 text-blue-400" />
                Основная информация
              </h2>
              <span className="text-xs text-gray-500">* обязательные поля</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <PrimaryInput
                  label="Название проекта *"
                  placeholder="Например: E-commerce платформа"
                  maxLength={100}
                  error={errors.name?.message}
                  {...register("name")}
                />
                <div className="flex justify-end text-[11px] text-gray-500 tabular-nums">
                  {nameValue.length} / 100
                </div>
              </div>

              <Controller
                control={control}
                name="area"
                render={({ field }) => (
                  <UniversalSelect
                    variant="form"
                    multiple={false}
                    searchable
                    caseInsensitive
                    label="Область разработки *"
                    placeholder="Выберите область разработки"
                    searchPlaceholder="Поиск области..."
                    emptyText="Область не найдена"
                    value={field.value}
                    onChange={field.onChange}
                    options={resolvedAreaOptions}
                    error={errors.area?.message}
                  />
                )}
              />

              <PrimaryInput
                type="url"
                label="Ссылка на репозиторий *"
                placeholder="https://github.com/username/repo"
                error={errors.githubUrl?.message}
                {...register("githubUrl")}
              />

              <PrimaryInput
                type="url"
                label="Сайт / демо (необязательно)"
                placeholder="https://example.com"
                error={errors.liveUrl?.message}
                {...register("liveUrl")}
              />
            </div>

            {/* Технологический стек */}
            <div className="space-y-2.5">
              <PrimaryInput
                label="Технологии проекта (через запятую) *"
                placeholder="React, TypeScript, Next.js, PostgreSQL"
                error={errors.techStack?.message}
                {...register("techStack")}
              />

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-gray-500 mr-1">
                  Быстрый выбор:
                </span>
                {QUICK_TECH_SUGGESTIONS.map((tech) => {
                  const isActive = parsedTechTags.some(
                    (item) => item.toLowerCase() === tech.toLowerCase(),
                  );
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => handleToggleQuickTech(tech)}
                      className={`px-2 py-0.5 text-xs rounded-md border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-blue-500/20 text-blue-300 border-blue-500/40"
                          : "bg-white/[0.03] text-gray-400 border-white/[0.08] hover:text-white hover:border-white/[0.18]"
                      }`}
                    >
                      {isActive ? `✓ ${tech}` : `+ ${tech}`}
                    </button>
                  );
                })}
              </div>

              {parsedTechTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {parsedTechTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-gray-800/80 text-gray-200 border border-gray-700/70 rounded-md"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleToggleQuickTech(tag)}
                        aria-label={`Удалить технологию ${tag}`}
                        className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <FiX className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Описание (Markdown) */}
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <MarkdownEditor
                  label="Описание проекта"
                  required
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  maxLength={8000}
                  placeholder="Расскажите о цели проекта, ключевых задачах, архитектуре и ожидаемом результате..."
                  error={errors.description?.message}
                />
              )}
            />
          </section>

          {/* Команда и роли */}
          <section className="card-primary p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <FiUsers className="w-4 h-4 text-blue-400" />
                Требуемые разработчики
              </h2>
              <span className="text-xs text-gray-400 tabular-nums">
                Мест: {totalSeats}
              </span>
            </div>

            <DeveloperRolesCreator
              initialRoles={resolvedInitial.requiredRoles}
              onSave={handleSaveRequiredRoles}
            />

            {errors.requiredRoles?.message && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center gap-2">
                <FiAlertCircle className="w-4 h-4 shrink-0" />
                <span>{errors.requiredRoles.message}</span>
              </div>
            )}
          </section>
        </div>

        {/* Боковая панель готовности и действий */}
        <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-4">
          <div className="card-primary p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">
                Готовность проекта
              </h2>
              <span className="text-xs text-blue-400 font-medium tabular-nums">
                {completedSteps} / {checklist.length}
              </span>
            </div>

            <div className="w-full h-1.5 bg-gray-800 rounded-sm overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-200"
                style={{
                  width: `${Math.round((completedSteps / checklist.length) * 100)}%`,
                }}
              />
            </div>

            <ul className="space-y-2.5 text-xs">
              {checklist.map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-2 ${
                    item.done ? "text-gray-200" : "text-gray-500"
                  }`}
                >
                  <FiCheckCircle
                    className={`w-4 h-4 shrink-0 ${
                      item.done ? "text-emerald-400" : "text-gray-600"
                    }`}
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-white/[0.06] grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-white/[0.03]">
                <div className="text-base font-semibold text-white tabular-nums">
                  {parsedTechTags.length}
                </div>
                <div className="text-[11px] text-gray-400">технологий</div>
              </div>
              <div className="p-2 rounded-lg bg-white/[0.03]">
                <div className="text-base font-semibold text-white tabular-nums">
                  {roles.length}
                </div>
                <div className="text-[11px] text-gray-400">ролей</div>
              </div>
              <div className="p-2 rounded-lg bg-white/[0.03]">
                <div className="text-base font-semibold text-white tabular-nums">
                  {totalSeats}
                </div>
                <div className="text-[11px] text-gray-400">мест</div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <PrimaryButton
                type="submit"
                variant="primary"
                disabled={isSubmitting || !canCreateProject}
                className="w-full whitespace-nowrap shrink-0"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <FiSave className="w-4 h-4" />
                    {isCreateMode ? "Создать проект" : "Сохранить изменения"}
                  </>
                )}
              </PrimaryButton>

              <PrimaryButton
                type="button"
                variant="gray_800"
                onClick={() => router.back()}
                className="w-full whitespace-nowrap shrink-0"
              >
                Отмена
              </PrimaryButton>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
};

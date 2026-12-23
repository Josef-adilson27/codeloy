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
  FiFileText,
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

import { MarkdownEditor } from "./MarkdownEditor";
import { DeveloperRolesCreator } from "./requireRolesCreate/DeveloperRolesCreator";
import { getAreaLabel, PROJECT_AREA_OPTIONS } from "@/constants/areas";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "../ui/inputs/PrimaryTextarea";
import PrimarySearchSelect, {
  UniversalSelectOption,
} from "../ui/selects/PrimarySearchSelect";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";
import { TECHNOLOGIES_WITH_ICONS } from "./constants";


export interface ProjectFormInitialValues {
  name: string;
  description: string;
  markdownContent: string;
  adrContent: string;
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
  markdownContent: "",
  adrContent: "",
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
      markdownContent: (data.markdownContent ?? "").trim(),
      adrContent: (data.adrContent ?? "").trim(),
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
      label: "Краткое описание (от 10 символов)",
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

              <PrimaryComboBox
                label="Область *"
                data={resolvedAreaOptions}
                value={watch()}
                onChange={(partial) => {
                  setValue(
                    "area",
                    partial.area as ProjectCreateFormData["area"],
                    {
                      shouldValidate: true,
                      shouldDirty: true,
                    },
                  );
                }}
                fieldName="area"
                placeholder="Сортировка"
                className="flex-1"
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
              <div className="flex flex-wrap items-center gap-1.5">
                <PrimarySearchSelect
                  multiple
                  searchable
                  caseInsensitive
                  selectedTechsSize={10}
                  options={TECHNOLOGIES_WITH_ICONS}
                  value={parsedTechTags}
                  onChange={(values) => {
                    setValue("techStack", (values ?? []).join(", "), {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                  }}
                  searchPlaceholder="Поиск технологии..."
                  emptyText="Технология не найдена"
                  allOptionLabel="Все технологии"
                  showSelectedCount
                  variant="form"
                  className="min-w-[200px] z-999"
                />
              </div>
            </div>

            {/* Краткое описание */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="project-description"
                  className="text-sm font-medium text-gray-300"
                >
                  Краткое описание <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-[11px] tabular-nums ${
                    descriptionValue.length > 500
                      ? "text-rose-400"
                      : "text-gray-500"
                  }`}
                >
                  {descriptionValue.length} / 500
                </span>
              </div>
              <PrimaryTextarea
                id="project-description"
                rows={3}
                maxLength={500}
                placeholder="Коротко опишите суть проекта для карточки и списка (1–3 предложения)..."
                error={errors.description?.message}
                {...register("description")}
              />
            </div>

            {/* Подробное описание (Markdown) */}
            <Controller
              name="markdownContent"
              control={control}
              render={({ field }) => (
                <MarkdownEditor
                  label="Подробное описание"
                  required={false}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  maxLength={50000}
                  placeholder="Расскажите о цели проекта, ключевых задачах, архитектуре и ожидаемом результате..."
                  error={errors.markdownContent?.message}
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

          {/* ADR (Architecture Decision Record) */}
          <section className="card-primary p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3.5">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <FiFileText className="w-4 h-4 text-blue-400" />
                ADR (Architecture Decision Record)
              </h2>
              <span className="text-xs text-gray-500">необязательно</span>
            </div>

            <Controller
              name="adrContent"
              control={control}
              render={({ field }) => (
                <MarkdownEditor
                  label="Архитектурные решения (Markdown)"
                  required={false}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  maxLength={50000}
                  placeholder={`# ADR-001: Выбор архитектуры\n\n## Контекст\nОпишите задачу и ограничения...\n\n## Решение\nКакое решение принято и почему...\n\n## Последствия\nПлюсы, минусы и компромиссы...`}
                  error={errors.adrContent?.message}
                />
              )}
            />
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
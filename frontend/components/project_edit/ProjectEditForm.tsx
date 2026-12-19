"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiCode,
  FiEdit3,
  FiLayers,
  FiSave,
  FiUsers,
  FiX,
} from "react-icons/fi";

import { DeveloperRoleReqiuredForProject } from "@/api/project/types";
import { getAreaLabel, PROJECT_AREA_OPTIONS } from "@/constants/areas";
import {
  ProjectCreateFormData,
  ProjectUpdateFormData,
  UpdateProjectSchema,
} from "@/schemas/project.schema";
import { MarkdownEditor } from "../project_create/MarkdownEditor";

import { DeveloperRolesCreator } from "../project_create/requireRolesCreate/DeveloperRolesCreator";
import { PrimaryButton } from "../ui/PrimaryButton";
import { AreaIcon } from "../ui/areas/AreaIcon";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "../ui/inputs/PrimaryTextarea";
import PrimaryComboBox  from "../ui/selects/PrimaryComboBox";
import PrimarySearchSelect, {
  UniversalSelectOption,
} from "../ui/selects/PrimarySearchSelect";
import { TECHNOLOGIES_WITH_ICONS } from "../project_create/constants";


export interface ProjectEditInitialValues {
  name?: string;
  description?: string;
  markdownContent?: string;
  techStack?: string;
  area?: string;
  githubUrl?: string;
  liveUrl?: string;
  requiredRoles?: DeveloperRoleReqiuredForProject[];
}

interface ProjectEditFormProps {
  initialValues?: ProjectEditInitialValues;
  isSubmitting: boolean;
  onSubmitProject: (payload: ProjectUpdateFormData) => Promise<void>;
}

const DEFAULT_EDIT_VALUES: Required<ProjectEditInitialValues> = {
  name: "",
  description: "",
  markdownContent: "",
  techStack: "",
  area: "",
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

const serializeRolesForCompare = (
  roles: Array<
    Pick<
      DeveloperRoleReqiuredForProject,
      | "position"
      | "level"
      | "techStack"
      | "count"
      | "filledCount"
      | "requirements"
    >
  >,
) =>
  JSON.stringify(
    roles.map((role) => ({
      position: role.position,
      level: role.level,
      techStack: [...(role.techStack ?? [])].sort(),
      count: Number(role.count ?? 1),
      filledCount: Number(role.filledCount ?? 0),
      requirements: (role.requirements ?? "").trim(),
    })),
  );

export const ProjectEditForm = ({
  initialValues,
  isSubmitting,
  onSubmitProject,
}: ProjectEditFormProps) => {
  const router = useRouter();

  const resolvedInitial = useMemo<Required<ProjectEditInitialValues>>(
    () => ({
      name: initialValues?.name ?? DEFAULT_EDIT_VALUES.name,
      description:
        initialValues?.description ?? DEFAULT_EDIT_VALUES.description,
      markdownContent:
        initialValues?.markdownContent ?? DEFAULT_EDIT_VALUES.markdownContent,
      techStack: initialValues?.techStack ?? DEFAULT_EDIT_VALUES.techStack,
      area: initialValues?.area ?? DEFAULT_EDIT_VALUES.area,
      githubUrl: initialValues?.githubUrl ?? DEFAULT_EDIT_VALUES.githubUrl,
      liveUrl: initialValues?.liveUrl ?? DEFAULT_EDIT_VALUES.liveUrl,
      requiredRoles:
        initialValues?.requiredRoles ?? DEFAULT_EDIT_VALUES.requiredRoles,
    }),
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

    const currentArea = resolvedInitial.area.trim();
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
  } = useForm<ProjectUpdateFormData>({
    resolver: zodResolver(UpdateProjectSchema),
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
  const liveUrlValue = watch("liveUrl") ?? "";
  const descriptionValue = watch("description") ?? "";
  const markdownContentValue = watch("markdownContent") ?? "";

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

  const changedSections = useMemo(() => {
    const initialRolesHash = serializeRolesForCompare(
      resolvedInitial.requiredRoles,
    );
    const currentRolesHash = serializeRolesForCompare(roles);

    const items = [
      {
        key: "name",
        label: "Название",
        changed: nameValue.trim() !== resolvedInitial.name.trim(),
      },
      {
        key: "area",
        label: "Область разработки",
        changed: areaValue.trim() !== resolvedInitial.area.trim(),
      },
      {
        key: "githubUrl",
        label: "GitHub репозиторий",
        changed: githubUrlValue.trim() !== resolvedInitial.githubUrl.trim(),
      },
      {
        key: "liveUrl",
        label: "Сайт / демо",
        changed: (liveUrlValue ?? "").trim() !== resolvedInitial.liveUrl.trim(),
      },
      {
        key: "techStack",
        label: "Стек технологий",
        changed:
          parseTechTags(techStackValue).join(",").toLowerCase() !==
          parseTechTags(resolvedInitial.techStack).join(",").toLowerCase(),
      },
      {
        key: "description",
        label: "Краткое описание",
        changed: descriptionValue.trim() !== resolvedInitial.description.trim(),
      },
      {
        key: "markdownContent",
        label: "Подробное описание (Markdown)",
        changed:
          markdownContentValue.trim() !==
          resolvedInitial.markdownContent.trim(),
      },
      {
        key: "requiredRoles",
        label: "Роли команды",
        changed: currentRolesHash !== initialRolesHash,
      },
    ];

    return items;
  }, [
    areaValue,
    descriptionValue,
    githubUrlValue,
    liveUrlValue,
    markdownContentValue,
    nameValue,
    resolvedInitial,
    roles,
    techStackValue,
  ]);

  const changedCount = changedSections.filter((item) => item.changed).length;
  const totalSeats = roles.reduce(
    (sum, role) => sum + Number(role.count ?? 0),
    0,
  );

  const onSubmit = async (data: ProjectUpdateFormData) => {
    const payload: ProjectUpdateFormData = {};

    const nextName = (data.name ?? "").trim();
    if (nextName !== resolvedInitial.name.trim()) {
      payload.name = nextName;
    }

    const nextArea = (data.area ?? "").trim();
    if (nextArea !== resolvedInitial.area.trim()) {
      payload.area = nextArea;
    }

    const nextGithubUrl = (data.githubUrl ?? "").trim();
    if (nextGithubUrl !== resolvedInitial.githubUrl.trim()) {
      payload.githubUrl = nextGithubUrl;
    }

    const nextLiveUrl = (data.liveUrl ?? "").trim();
    if (nextLiveUrl !== resolvedInitial.liveUrl.trim()) {
      payload.liveUrl = nextLiveUrl ? nextLiveUrl : null;
    }

    const nextTechStack = (data.techStack ?? "").trim();
    if (
      parseTechTags(nextTechStack).join(",").toLowerCase() !==
      parseTechTags(resolvedInitial.techStack).join(",").toLowerCase()
    ) {
      payload.techStack = nextTechStack;
    }

    const nextDescription = (data.description ?? "").trim();
    if (nextDescription !== resolvedInitial.description.trim()) {
      payload.description = nextDescription;
    }

    const nextMarkdownContent = (data.markdownContent ?? "").trim();
    if (nextMarkdownContent !== resolvedInitial.markdownContent.trim()) {
      payload.markdownContent = nextMarkdownContent;
    }

    if (
      serializeRolesForCompare(roles) !==
      serializeRolesForCompare(resolvedInitial.requiredRoles)
    ) {
      payload.requiredRoles = roles.map((role) => ({
        id: role.id,
        position: role.position,
        level: role.level,
        techStack: role.techStack,
        count: Number(role.count),
        filledCount: Number(role.filledCount ?? 0),
        requirements: role.requirements ?? "",
      }));
    }

    await onSubmitProject(payload);
  };

  const onInvalid = () => {
    toast.error("Проверьте корректность заполненных полей");
  };

  return (
    <div className="w-full mx-auto space-y-6">
      {/* Заголовок страницы редактирования */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/20 shrink-0">
            <FiCode className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Редактирование проекта
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">
              Обновите нужные параметры проекта — все поля необязательны.
            </p>
          </div>
        </div>
      </div>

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
              <span className="text-xs text-gray-500">
                все поля необязательны
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <PrimaryInput
                  label="Название проекта"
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
                label="Ссылка на репозиторий"
                placeholder="https://github.com/username/repo"
                error={errors.githubUrl?.message}
                {...register("githubUrl")}
              />

              <PrimaryInput
                type="url"
                label="Сайт / демо"
                placeholder="https://example.com"
                error={errors.liveUrl?.message}
                {...register("liveUrl")}
              />
            </div>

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

            {/* Краткое описание */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="project-edit-description"
                  className="text-sm font-medium text-gray-300"
                >
                  Краткое описание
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
                id="project-edit-description"
                rows={3}
                maxLength={500}
                required={false}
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
        </div>

        {/* Боковая панель статуса изменений и действий */}
        <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-4">
          <div className="card-primary p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <FiEdit3 className="w-4 h-4 text-blue-400" />
                Параметры обновления
              </h2>
              <span className="text-xs text-blue-400 font-medium tabular-nums">
                Изменено: {changedCount}
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              Вы можете изменить только отдельные поля или очистить
              необязательные параметры — остальные данные останутся без
              изменений.
            </p>

            <ul className="space-y-2 text-xs">
              {changedSections.map((item) => (
                <li
                  key={item.key}
                  className={`flex items-center justify-between gap-2 ${
                    item.changed ? "text-gray-200" : "text-gray-500"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <FiCheckCircle
                      className={`w-4 h-4 shrink-0 ${
                        item.changed ? "text-blue-400" : "text-gray-700"
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[11px] text-gray-500">
                    {item.changed ? "изменено" : "без изменений"}
                  </span>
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
                disabled={isSubmitting}
                className="w-full whitespace-nowrap shrink-0"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <FiSave className="w-4 h-4" />
                    Сохранить изменения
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

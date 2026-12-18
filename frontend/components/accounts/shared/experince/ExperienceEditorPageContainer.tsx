"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiCheck,
  FiExternalLink,
  FiGlobe,
  FiLoader,
  FiMapPin,
  FiPlus,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { toast } from "sonner";

import {
  useCreateExperience,
  useDeleteExperience,
  useGetCurrentUserExperienceList,
  useUpdateExperience,
} from "@/api/user/user.hooks";
import { MarkdownEditor } from "@/components/project_create/MarkdownEditor";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { TechIcon } from "@/components/ui/techStackLists/TechIcon";
import {
  normalizeTechnolgiesList,
  TECH_STACK_PRESETS,
} from "@/constants/technologies";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  experienceSchema,
  type ExperienceFormValues,
} from "@/schemas/experience.schema";
import { UserExperienceType } from "./types";
import { calculateDuration, formatPeriod } from "./utils";

const DESCRIPTION_MAX = 2000;
const MAX_TECH_STACK = 20;
const BACK_HREF = "/profile/account?tab=experience";

const EXPERIENCE_MARKDOWN_TEMPLATE = `## Ключевые задачи

- Разработка и развитие клиентской/серверной части продукта
- Проектирование архитектуры и оптимизация производительности

## Достижения

- Опишите измеримый результат или вклад в команду
`;

const EMPTY_VALUES: ExperienceFormValues = {
  companyName: "",
  companyUrl: "",
  companyLogo: "",
  position: "",
  location: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  description: "",
  techStack: "",
};

const toFormValues = (
  experience: UserExperienceType,
): ExperienceFormValues => ({
  companyName: experience.companyName,
  companyUrl: experience.companyUrl || "",
  companyLogo: experience.companyLogo || "",
  position: experience.position,
  location: experience.location || "",
  startDate: experience.startDate ? experience.startDate.split("T")[0] : "",
  endDate: experience.endDate ? experience.endDate.split("T")[0] : "",
  isCurrent: experience.isCurrent,
  description: experience.description || "",
  techStack: experience.techStack?.join(", ") || "",
});

const isValidHttpUrl = (value: string) => {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const pluralizeRu = (
  count: number,
  forms: [one: string, few: string, many: string],
) => {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
};

interface ExperienceEditorPageContainerProps {
  experienceId?: string;
}

export const ExperienceEditorPageContainer = ({
  experienceId,
}: ExperienceEditorPageContainerProps) => {
  const router = useRouter();
  const { isFetched: isUserFetched } = useAppUserData();
  const isEditMode = Boolean(experienceId);

  const {
    data: experiences = [],
    isLoading: isExperienceLoading,
    isError: isExperienceError,
    refetch: refetchExperience,
  } = useGetCurrentUserExperienceList();

  const createExperience = useCreateExperience();
  const updateExperience = useUpdateExperience();
  const deleteExperience = useDeleteExperience();

  const editingExperience = useMemo(
    () =>
      isEditMode
        ? experiences.find((item) => item.id === experienceId)
        : undefined,
    [experiences, experienceId, isEditMode],
  );

  const [techStack, setTechStack] = useState<string[]>([]);
  const [techInput, setTechInput] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceSchema),
    mode: "onChange",
    defaultValues: EMPTY_VALUES,
  });

  const isCurrent = Boolean(watch("isCurrent"));
  const startDate = watch("startDate") ?? "";
  const endDate = watch("endDate") ?? "";
  const watchedCompany = watch("companyName") ?? "";
  const watchedPosition = watch("position") ?? "";
  const watchedCompanyUrl = watch("companyUrl")?.trim() ?? "";

  const isPending =
    isSubmitting ||
    createExperience.isPending ||
    updateExperience.isPending ||
    deleteExperience.isPending;

  useEffect(() => {
    if (!isEditMode || !editingExperience) return;
    reset(toFormValues(editingExperience));
    setTechStack(normalizeTechnolgiesList(editingExperience.techStack));
    setTechInput("");
  }, [isEditMode, editingExperience, reset]);

  if (isEditMode && (isExperienceLoading || !isUserFetched)) {
    return <SkeletonFactory type="ideas.editor" />;
  }

  if (isEditMode && (isExperienceError || !editingExperience)) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить запись об опыте для редактирования. Возможно,
            она была удалена или ссылка устарела.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => refetchExperience()}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
            >
              Повторить
            </button>
            <Link
              href={BACK_HREF}
              className="px-4 py-2 rounded-xl border border-white/10 text-sm text-gray-300 hover:text-white hover:bg-white/[0.04] transition"
            >
              Вернуться к опыту
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const syncTechStack = (next: string[]) => {
    setTechStack(next);
    setValue("techStack", next.join(", "), {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const toggleTech = (tech: string) => {
    if (isPending) return;
    const lower = tech.toLowerCase();
    const exists = techStack.some((item) => item.toLowerCase() === lower);
    if (exists) {
      syncTechStack(techStack.filter((item) => item.toLowerCase() !== lower));
    } else if (techStack.length < MAX_TECH_STACK) {
      syncTechStack([...techStack, tech]);
    }
  };

  const addCustomTech = () => {
    if (isPending) return;
    const trimmed = techInput.trim();
    if (!trimmed) return;
    const exists = techStack.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase(),
    );
    if (!exists && techStack.length < MAX_TECH_STACK) {
      syncTechStack([...techStack, trimmed]);
    }
    setTechInput("");
  };

  const handleTechInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomTech();
    }
  };

  const handleTypeChange = (current: boolean) => {
    setValue("isCurrent", current, { shouldDirty: true, shouldValidate: true });
    if (current) {
      setValue("endDate", "", { shouldDirty: true, shouldValidate: true });
    }
  };

  const handleDelete = async () => {
    if (!editingExperience?.id || isPending) return;
    setSubmitError(null);
    try {
      await deleteExperience.mutateAsync(editingExperience.id);
      toast.success("Запись удалена");
      router.push(BACK_HREF);
    } catch {
      setSubmitError("Не удалось удалить запись об опыте. Попробуйте ещё раз.");
    }
  };

  const onSubmit = async (values: ExperienceFormValues) => {
    setSubmitError(null);

    const payload: UserExperienceType = {
      id: editingExperience?.id,
      companyName: values.companyName.trim(),
      companyUrl: isEditMode
        ? values.companyUrl?.trim() ?? ""
        : values.companyUrl?.trim() || undefined,
      companyLogo: isEditMode
        ? values.companyLogo?.trim() ?? ""
        : values.companyLogo?.trim() || undefined,
      position: values.position.trim(),
      location: isEditMode
        ? values.location?.trim() ?? ""
        : values.location?.trim() || undefined,
      startDate: values.startDate,
      endDate: values.isCurrent
        ? undefined
        : values.endDate?.trim() || undefined,
      isCurrent: values.isCurrent,
      description: isEditMode
        ? values.description?.trim() ?? ""
        : values.description?.trim() || undefined,
      techStack,
    };

    try {
      if (isEditMode && editingExperience?.id) {
        await updateExperience.mutateAsync(payload);
        toast.success("Опыт работы обновлён");
      } else {
        await createExperience.mutateAsync(payload);
        toast.success("Опыт работы добавлен");
      }
      router.push(BACK_HREF);
    } catch {
      setSubmitError(
        "Не удалось сохранить запись об опыте. Проверьте заполненные поля и попробуйте снова.",
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6"
    >
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <Link
            href={BACK_HREF}
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition"
          >
            <FiArrowLeft className="w-3.5 h-3.5" />
            <span>Назад к опыту</span>
          </Link>

          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              {isEditMode ? "Редактировать опыт работы" : "Новый опыт работы"}
            </h1>
            <span className="text-xs text-gray-400 tabular-nums">
              {techStack.length}{" "}
              {pluralizeRu(techStack.length, [
                "технология",
                "технологии",
                "технологий",
              ])}{" "}
              · {isCurrent ? "Текущая работа" : "Прошлый опыт"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap shrink-0">
          <Link
            href={BACK_HREF}
            aria-disabled={isPending}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/[0.06] border border-white/10 transition inline-flex items-center justify-center whitespace-nowrap ${
              isPending ? "pointer-events-none opacity-40" : ""
            }`}
          >
            Отмена
          </Link>

          <PrimaryButton
            type="submit"
            disabled={isPending}
            className="min-h-[40px] px-5 py-2 whitespace-nowrap shrink-0"
          >
            {isPending ? (
              <FiLoader className="w-4 h-4 animate-spin" />
            ) : (
              <FiCheck className="w-4 h-4" />
            )}
            <span>
              {isPending
                ? "Сохранение..."
                : isEditMode
                  ? "Сохранить изменения"
                  : "Добавить опыт"}
            </span>
          </PrimaryButton>
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
        >
          {submitError}
        </div>
      )}

      {/* Main 2-Column Studio Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Main Form Canvas (Left) */}
        <div className="xl:col-span-8 space-y-5 min-w-0">
          {/* Basic Info Card */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6 space-y-5">
            <div>
              <span
                id="experience-type-label"
                className="block text-xs font-medium text-gray-300 mb-2"
              >
                Статус занятости
              </span>
              <div
                role="radiogroup"
                aria-labelledby="experience-type-label"
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={!isCurrent}
                  disabled={isPending}
                  onClick={() => handleTypeChange(false)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl border transition text-center text-sm font-medium cursor-pointer disabled:opacity-50 ${
                    !isCurrent
                      ? "bg-blue-500/20 border-blue-500/40 text-white"
                      : "bg-black/30 border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  Прошлый опыт
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={isCurrent}
                  disabled={isPending}
                  onClick={() => handleTypeChange(true)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl border transition text-center text-sm font-medium cursor-pointer disabled:opacity-50 ${
                    isCurrent
                      ? "bg-emerald-500/20 border-emerald-500/40 text-white"
                      : "bg-black/30 border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  Текущая работа
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PrimaryInput
                label="Название компании *"
                placeholder="Яндекс"
                maxLength={100}
                disabled={isPending}
                error={errors.companyName?.message}
                {...register("companyName")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />
              <PrimaryInput
                label="Должность *"
                placeholder="Senior Frontend Developer"
                maxLength={100}
                disabled={isPending}
                error={errors.position?.message}
                {...register("position")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="experience-company-url"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-300"
                  >
                    <FiGlobe className="w-3.5 h-3.5 text-gray-400" />
                    <span>Сайт компании</span>
                  </label>
                  <div className="flex items-center gap-2">
                    {isValidHttpUrl(watchedCompanyUrl) && (
                      <a
                        href={watchedCompanyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition"
                      >
                        <span>Открыть</span>
                        <FiExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {watchedCompanyUrl && (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() =>
                          setValue("companyUrl", "", {
                            shouldDirty: true,
                            shouldValidate: true,
                          })
                        }
                        className="text-xs text-gray-400 hover:text-white transition cursor-pointer"
                      >
                        Очистить
                      </button>
                    )}
                  </div>
                </div>
                <PrimaryInput
                  id="experience-company-url"
                  type="url"
                  placeholder="https://yandex.ru"
                  disabled={isPending}
                  error={errors.companyUrl?.message}
                  {...register("companyUrl")}
                  className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
                />
              </div>

              <PrimaryInput
                label="Локация"
                labelIcon={<FiMapPin className="w-3.5 h-3.5" />}
                placeholder="Москва / Удалённо"
                maxLength={100}
                disabled={isPending}
                error={errors.location?.message}
                {...register("location")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <PrimaryInput
                label="Дата начала *"
                labelIcon={<FiCalendar className="w-3.5 h-3.5" />}
                type="date"
                disabled={isPending}
                error={errors.startDate?.message}
                {...register("startDate", { deps: ["endDate"] })}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />
              <PrimaryInput
                label={isCurrent ? "Дата окончания" : "Дата окончания *"}
                labelIcon={<FiCalendar className="w-3.5 h-3.5" />}
                type="date"
                min={startDate || undefined}
                disabled={isCurrent || isPending}
                placeholder={isCurrent ? "По настоящее время" : undefined}
                error={errors.endDate?.message}
                {...register("endDate")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-50 transition"
              />
            </div>
          </section>

          {/* Markdown Description Card */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6">
      

                        <Controller
                          name="description"
                          control={control}
                          render={({ field }) => (
                            <MarkdownEditor
                              label="Описание проекта"
                              required={false}
                              value={field.value ?? ""}
                              onChange={field.onChange}
                              maxLength={500}
                              placeholder="Расскажите о цели проекта, ключевых задачах, архитектуре и ожидаемом результате..."
                              error={errors.description?.message}
                            />
                          )}
                        />
          </section>
        </div>

        {/* Settings Sidebar (Right) */}
        <aside className="xl:col-span-4 space-y-5 xl:sticky xl:top-4">
          <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-5">
            {/* Summary Preview */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-300">
                <FiBriefcase className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Предпросмотр периода</span>
              </div>
              <div className="rounded-xl bg-black/25 border border-white/[0.06] p-3.5 space-y-1">
                <p className="text-sm font-semibold text-white truncate">
                  {watchedCompany.trim() || "Название компании"}
                </p>
                <p className="text-xs text-gray-300 truncate">
                  {watchedPosition.trim() || "Должность"}
                </p>
                <p className="text-xs text-gray-500 tabular-nums pt-1">
                  {startDate
                    ? `${formatPeriod(startDate, endDate || undefined, isCurrent)} · ${calculateDuration(startDate, isCurrent ? undefined : endDate || undefined)}`
                    : "Укажите дату начала работы"}
                </p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
              <label className="block text-xs font-medium text-gray-300">
                Стек технологий{" "}
                <span className="text-gray-500 font-normal tabular-nums">
                  ({techStack.length}/{MAX_TECH_STACK})
                </span>
              </label>

              <div className="flex flex-wrap gap-1.5">
                {TECH_STACK_PRESETS.map((tech) => {
                  const active = techStack.some(
                    (item) => item.toLowerCase() === tech.toLowerCase(),
                  );
                  return (
                    <button
                      key={tech}
                      type="button"
                      disabled={
                        isPending ||
                        (!active && techStack.length >= MAX_TECH_STACK)
                      }
                      aria-pressed={active}
                      onClick={() => toggleTech(tech)}
                      className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs border transition inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                        active
                          ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                          : "bg-white/[0.03] border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      <TechIcon tech={tech} size={14} />
                      <span>{tech}</span>
                    </button>
                  );
                })}

                {techStack
                  .filter(
                    (t) =>
                      !TECH_STACK_PRESETS.some(
                        (preset) => preset.toLowerCase() === t.toLowerCase(),
                      ),
                  )
                  .map((custom) => (
                    <button
                      key={custom}
                      type="button"
                      disabled={isPending}
                      aria-pressed="true"
                      onClick={() => toggleTech(custom)}
                      className="min-h-[32px] px-2.5 py-1 rounded-lg text-xs border bg-blue-500/20 border-blue-500/40 text-blue-300 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
                    >
                      <TechIcon tech={custom} size={14} />
                      <span>{custom}</span>
                      <FiX className="w-3 h-3" />
                    </button>
                  ))}
              </div>

              <div className="flex items-start gap-2">
                <div className="flex-1 min-w-0">
                  <PrimaryInput
                    type="text"
                    disabled={isPending || techStack.length >= MAX_TECH_STACK}
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={handleTechInputKeyDown}
                    aria-label="Своя технология"
                    placeholder="Своя технология (Enter)..."
                    className="w-full rounded-lg bg-black/30 border border-white/10 px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-50 transition"
                  />
                </div>
                <button
                  type="button"
                  onClick={addCustomTech}
                  disabled={
                    isPending ||
                    !techInput.trim() ||
                    techStack.length >= MAX_TECH_STACK
                  }
                  aria-label="Добавить технологию"
                  className="min-w-[36px] min-h-[34px] px-2.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-gray-300 disabled:opacity-30 cursor-pointer flex items-center justify-center shrink-0"
                >
                  <FiPlus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Delete Section (Edit Mode) */}
            {isEditMode && editingExperience && (
              <div className="pt-4 border-t border-white/[0.08]">
                {confirmDelete ? (
                  <div className="space-y-2.5">
                    <p className="text-xs text-gray-300">
                      Удалить запись «{editingExperience.companyName} —{" "}
                      {editingExperience.position}» без возможности
                      восстановления?
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={handleDelete}
                        className="flex-1 min-h-[38px] px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-medium transition cursor-pointer"
                      >
                        {deleteExperience.isPending
                          ? "Удаление..."
                          : "Да, удалить"}
                      </button>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => setConfirmDelete(false)}
                        className="min-h-[38px] px-3 py-2 rounded-xl text-xs text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                      >
                        Отмена
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => setConfirmDelete(true)}
                    className="w-full min-h-[40px] px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-medium text-rose-300 inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-40"
                  >
                    <FiTrash2 className="w-3.5 h-3.5" />
                    <span>Удалить запись</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
    </form>
  );
};

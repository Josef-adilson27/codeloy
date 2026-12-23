"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  FiArrowLeft,
  FiCheck,
  FiCode,
  FiExternalLink,
  FiGithub,
  FiLoader,
  FiTrash2,
} from "react-icons/fi";

import { MarkdownEditor } from "@/components/project_create/MarkdownEditor";
import { TECHNOLOGIES_WITH_ICONS } from "@/components/project_create/constants";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";
import PrimarySearchSelect from "@/components/ui/selects/PrimarySearchSelect";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  ADR_MAX,
  DESCRIPTION_MAX,
  MARKDOWN_MAX,
  NAME_MAX,
  personalProjectSchema,
  toFormValues,
  type PersonalProjectFormValues,
} from "@/schemas/personal-project.schema";
import {
  useCreatePersonalProject,
  useDeletePersonalProject,
  useGetPersonalProjectById,
  useUpdatePersonalProject,
} from "@/api/personalProjects/personal-projects.hooks";

const isValidHttpUrl = (value: string) => {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

interface PersonalProjectEditorPageContainerProps {
  projectId?: string;
}

export const PersonalProjectEditorPageContainer = ({
  projectId,
}: PersonalProjectEditorPageContainerProps) => {
  const router = useRouter();
  const { user, isFetched: isUserFetched } = useAppUserData();
  const isEditMode = Boolean(projectId);

  const {
    data: editingProject,
    isLoading: isProjectLoading,
    isError: isProjectError,
    refetch: refetchProject,
  } = useGetPersonalProjectById(projectId ?? "");

  const createProject = useCreatePersonalProject();
  const updateProject = useUpdatePersonalProject();
  const deleteProject = useDeletePersonalProject();

  const [techStack, setTechStack] = useState<string[]>([]);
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
  } = useForm<PersonalProjectFormValues>({
    resolver: zodResolver(personalProjectSchema),
    defaultValues: toFormValues(null),
  });

  const watchedName = watch("name") ?? "";
  const watchedDescription = watch("description") ?? "";
  const watchedGithubUrl = watch("githubUrl")?.trim() ?? "";
  const watchedLiveUrl = watch("liveUrl")?.trim() ?? "";

  const isPending =
    isSubmitting ||
    createProject.isPending ||
    updateProject.isPending ||
    deleteProject.isPending;

  useEffect(() => {
    if (!isEditMode || !editingProject) return;

    reset(toFormValues(editingProject));
    setTechStack(editingProject.techStack ?? []);
  }, [isEditMode, editingProject, reset]);

  if (isEditMode && (isProjectLoading || !isUserFetched)) {
    return <SkeletonFactory type="ideas.editor" />;
  }

  if (isEditMode && (isProjectError || !editingProject)) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить личный проект для редактирования. Возможно, он
            был удалён или ссылка устарела.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => refetchProject()}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
            >
              Повторить
            </button>
            <Link
              href="/profile/account"
              className="px-4 py-2 rounded-xl border border-white/10 text-sm text-gray-300 hover:text-white hover:bg-white/[0.04] transition"
            >
              В профиль
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const canManage =
    !isEditMode ||
    (Boolean(editingProject) &&
      (user?.id === editingProject?.userId || user?.role === "ADMIN"));

  if (isEditMode && editingProject && !canManage) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            У вас нет прав для редактирования этого проекта.
          </p>
          <Link
            href={`/profile/personal_projects/${editingProject.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Вернуться к проекту</span>
          </Link>
        </div>
      </div>
    );
  }

  const cancelHref =
    isEditMode && editingProject
      ? `/profile/personal_projects/${editingProject.id}`
      : "/profile/account";

  const handleTechStackChange = (values?: string[]) => {
    if (isPending) return;
    setTechStack((values ?? []).slice(0, 15));
  };

  const handleDelete = async () => {
    if (!editingProject || isPending) return;
    setSubmitError(null);
    try {
      await deleteProject.mutateAsync(editingProject.id);
      router.push("/profile/account");
    } catch {
      setSubmitError("Не удалось удалить проект. Попробуйте ещё раз.");
    }
  };

  const onSubmit = async (values: PersonalProjectFormValues) => {
    setSubmitError(null);
    try {
      if (isEditMode && editingProject) {
        const updated = await updateProject.mutateAsync({
          id: editingProject.id,
          data: {
            name: values.name.trim(),
            description: values.description.trim(),
            markdownContent: values.markdownContent?.trim() ?? "",
            adrContent: values.adrContent?.trim() ?? "",
            githubUrl: values.githubUrl?.trim()
              ? values.githubUrl.trim()
              : null,
            liveUrl: values.liveUrl?.trim() ? values.liveUrl.trim() : null,
            techStack,
          },
        });
        router.push(`/profile/personal_projects/${updated.id}`);
        return;
      }

      const created = await createProject.mutateAsync({
        name: values.name.trim(),
        description: values.description.trim(),
        markdownContent: values.markdownContent?.trim() ?? "",
        adrContent: values.adrContent?.trim() ?? "",
        githubUrl: values.githubUrl?.trim() || undefined,
        liveUrl: values.liveUrl?.trim() || undefined,
        techStack,
      });
      router.push(`/profile/personal_projects/${created.id}`);
    } catch {
      setSubmitError(
        "Не удалось сохранить проект. Проверьте заполненные поля и попробуйте снова.",
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6"
    >
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <Link
            href={cancelHref}
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition"
          >
            <FiArrowLeft className="w-3.5 h-3.5" />
            <span>{isEditMode ? "Назад к проекту" : "Назад в профиль"}</span>
          </Link>

          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              {isEditMode
                ? "Редактировать личный проект"
                : "Новый личный проект"}
            </h1>
            <span className="text-xs text-gray-400 tabular-nums">
              Стек: {techStack.length}/15
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap shrink-0">
          <Link
            href={cancelHref}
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
                  : "Создать проект"}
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
        <div className="xl:col-span-8 space-y-5 min-w-0">
          {/* Name & Short Description Card */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="personal-project-name"
                  className="text-xs font-medium text-gray-300"
                >
                  Название проекта <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-xs tabular-nums ${
                    watchedName.length > NAME_MAX
                      ? "text-rose-400"
                      : "text-gray-500"
                  }`}
                >
                  {watchedName.length}/{NAME_MAX}
                </span>
              </div>

              <PrimaryInput
                id="personal-project-name"
                type="text"
                maxLength={NAME_MAX}
                disabled={isPending}
                aria-invalid={Boolean(errors.name)}
                error={errors.name?.message}
                placeholder="Например: DevNotes — локальный менеджер заметок"
                {...register("name")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-base sm:text-lg font-medium text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="personal-project-description"
                  className="text-xs font-medium text-gray-300"
                >
                  Краткое описание <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-xs tabular-nums ${
                    watchedDescription.length > DESCRIPTION_MAX
                      ? "text-rose-400"
                      : "text-gray-500"
                  }`}
                >
                  {watchedDescription.length}/{DESCRIPTION_MAX}
                </span>
              </div>

              <PrimaryTextarea
                id="personal-project-description"
                rows={3}
                maxLength={DESCRIPTION_MAX}
                disabled={isPending}
                aria-invalid={Boolean(errors.description)}
                error={errors.description?.message}
                placeholder="Коротко опишите суть проекта, для кого он и какие задачи решает..."
                {...register("description")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition resize-y min-h-[96px] leading-relaxed"
              />
            </div>
          </section>

          {/* Detailed Markdown Content Card */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6">
            <Controller
              control={control}
              name="markdownContent"
              render={({ field }) => (
                <MarkdownEditor
                  label="Подробное описание"
                  required={false}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  maxLength={MARKDOWN_MAX}
                  placeholder="Подробно расскажите о функциональности, особенностях реализации, скриншотах и планах в формате Markdown..."
                  error={errors.markdownContent?.message}
                />
              )}
            />
          </section>

          {/* Project Links Card */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6 space-y-4">
            <div className="space-y-0.5">
              <h2 className="text-sm font-medium text-white">
                Ссылки на репозиторий и демо
              </h2>
              <p className="text-xs text-gray-400">
                Необязательно, но ссылки помогают быстро оценить код и
                результат.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="personal-project-github"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300"
                  >
                    <FiGithub className="w-3.5 h-3.5 text-gray-400" />
                    <span>GitHub URL</span>
                    <span className="text-gray-500 font-normal">
                      (необязательно)
                    </span>
                  </label>

                  <div className="flex items-center gap-2">
                    {isValidHttpUrl(watchedGithubUrl) && (
                      <a
                        href={watchedGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:text-blue-300 transition"
                      >
                        Открыть
                      </a>
                    )}
                    {watchedGithubUrl && (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() =>
                          setValue("githubUrl", "", {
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
                  id="personal-project-github"
                  type="url"
                  disabled={isPending}
                  aria-invalid={Boolean(errors.githubUrl)}
                  error={errors.githubUrl?.message}
                  placeholder="https://github.com/user/repo"
                  {...register("githubUrl")}
                  className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="personal-project-live"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300"
                  >
                    <FiExternalLink className="w-3.5 h-3.5 text-gray-400" />
                    <span>Live URL</span>
                    <span className="text-gray-500 font-normal">
                      (необязательно)
                    </span>
                  </label>

                  <div className="flex items-center gap-2">
                    {isValidHttpUrl(watchedLiveUrl) && (
                      <a
                        href={watchedLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:text-blue-300 transition"
                      >
                        Открыть
                      </a>
                    )}
                    {watchedLiveUrl && (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() =>
                          setValue("liveUrl", "", {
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
                  id="personal-project-live"
                  type="url"
                  disabled={isPending}
                  aria-invalid={Boolean(errors.liveUrl)}
                  error={errors.liveUrl?.message}
                  placeholder="https://my-project.vercel.app"
                  {...register("liveUrl")}
                  className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
                />
              </div>
            </div>
          </section>

          {/* ADR Section at the Bottom */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6">
            <Controller
              control={control}
              name="adrContent"
              render={({ field }) => (
                <MarkdownEditor
                  label="ADR (Architecture Decision Record)"
                  required={false}
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  maxLength={ADR_MAX}
                  placeholder="Зафиксируйте ключевые архитектурные решения, контекст, альтернативы и последствия в формате Markdown..."
                  error={errors.adrContent?.message}
                />
              )}
            />
          </section>
        </div>

        {/* Settings Sidebar (Right) */}
        <aside className="xl:col-span-4 space-y-5 xl:sticky xl:top-4">
          <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-gray-300">
                Стек технологий{" "}
                <span className="text-gray-500 font-normal tabular-nums">
                  ({techStack.length}/15)
                </span>
              </label>

              <PrimarySearchSelect
                multiple
                searchable
                caseInsensitive
                disabled={isPending}
                selectedTechsSize={10}
                labelIcon={<FiCode className="w-4 h-4" />}
                options={TECHNOLOGIES_WITH_ICONS}
                value={techStack}
                onChange={handleTechStackChange}
                placeholder="Выберите технологии..."
                allOptionLabel="Сбросить все"
                searchPlaceholder="Поиск технологии..."
                emptyText="Технология не найдена"
                variant="form"
              />
            </div>

            {isEditMode && editingProject && (
              <div className="pt-4 border-t border-white/[0.08]">
                {confirmDelete ? (
                  <div className="space-y-2.5">
                    <p className="text-xs text-gray-300">
                      Удалить проект без возможности восстановления?
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={handleDelete}
                        className="flex-1 min-h-[38px] px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-medium transition cursor-pointer"
                      >
                        {deleteProject.isPending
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
                    <span>Удалить проект</span>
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

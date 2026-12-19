"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type KeyboardEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  FiArrowLeft,
  FiCheck,
  FiExternalLink,
  FiGithub,
  FiLoader,
  FiPlus,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import {
  useCreateIdea,
  useDeleteIdea,
  useGetIdeaById,
  useUpdateIdea,
} from "@/api/ideas/ideas.hooks";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";

import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import { IDEA_CATEGORIES, IDEA_TECH_PRESETS, pluralizeRu } from "./constants";
import { ideaFormSchema, IdeaFormValues } from "@/schemas/ideaFormSchema";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";
import { MarkdownEditor } from "../project_create/MarkdownEditor";

const IDEA_CATEGORY_OPTIONS = [
  { value: "", label: "Без категории" },
  ...IDEA_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  })),
];

const isValidHttpUrl = (value: string) => {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

interface IdeaEditorPageContainerProps {
  ideaId?: string;
}

export const IdeaEditorPageContainer = ({
  ideaId,
}: IdeaEditorPageContainerProps) => {
  const router = useRouter();
  const { user, isFetched: isUserFetched } = useAppUserData();
  const isEditMode = Boolean(ideaId);

  const {
    data: editingIdea,
    isLoading: isIdeaLoading,
    isError: isIdeaError,
    refetch: refetchIdea,
  } = useGetIdeaById(ideaId ?? "");

  const createIdea = useCreateIdea();
  const updateIdea = useUpdateIdea();
  const deleteIdea = useDeleteIdea();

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
  } = useForm<IdeaFormValues>({
    resolver: zodResolver(ideaFormSchema),
    defaultValues: {
      title: "",
      description: "",
      markdownContent: "",
      category: "",
      githubUrl: "",
      liveUrl: "",
    },
  });

  const watchedTitle = watch("title") ?? "";
  const watchedDescription = watch("description") ?? "";
  const watchedCategory = watch("category") ?? "";
  const watchedGithubUrl = watch("githubUrl")?.trim() ?? "";
  const watchedLiveUrl = watch("liveUrl")?.trim() ?? "";

  const isPending =
    isSubmitting ||
    createIdea.isPending ||
    updateIdea.isPending ||
    deleteIdea.isPending;

  useEffect(() => {
    if (!isEditMode || !editingIdea) return;

    reset({
      title: editingIdea.title,
      description: editingIdea.description,
      markdownContent: editingIdea.markdownContent ?? "",
      category: editingIdea.category ?? "",
      githubUrl: editingIdea.githubUrl ?? "",
      liveUrl: editingIdea.liveUrl ?? "",
    });
    setTechStack(editingIdea.techStack ?? []);
    setTechInput("");
  }, [isEditMode, editingIdea, reset]);

  if (isEditMode && (isIdeaLoading || !isUserFetched)) {
    return <SkeletonFactory type="ideas.editor" />;
  }

  if (isEditMode && (isIdeaError || !editingIdea)) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить идею для редактирования. Возможно, она была
            удалена или ссылка устарела.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => refetchIdea()}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
            >
              Повторить
            </button>
            <Link
              href="/profile/ideas"
              className="px-4 py-2 rounded-xl border border-white/10 text-sm text-gray-300 hover:text-white hover:bg-white/[0.04] transition"
            >
              К списку идей
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const canManage =
    !isEditMode ||
    (Boolean(editingIdea) &&
      (user?.id === editingIdea?.authorId || user?.role === "ADMIN"));

  if (isEditMode && editingIdea && !canManage) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            У вас нет прав для редактирования этой идеи.
          </p>
          <Link
            href={`/profile/ideas/${editingIdea.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Вернуться к идее</span>
          </Link>
        </div>
      </div>
    );
  }

  const cancelHref =
    isEditMode && editingIdea
      ? `/profile/ideas/${editingIdea.id}`
      : "/profile/ideas";

  const toggleTech = (tech: string) => {
    if (isPending) return;
    setTechStack((prev) =>
      prev.includes(tech)
        ? prev.filter((item) => item !== tech)
        : prev.length < 15
          ? [...prev, tech]
          : prev,
    );
  };

  const addCustomTech = () => {
    if (isPending) return;
    const trimmed = techInput.trim();
    if (!trimmed) return;
    const exists = techStack.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase(),
    );
    if (!exists && techStack.length < 15) {
      setTechStack((prev) => [...prev, trimmed]);
    }
    setTechInput("");
  };

  const handleTechInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomTech();
    }
  };

  const handleDelete = async () => {
    if (!editingIdea || isPending) return;
    setSubmitError(null);
    try {
      await deleteIdea.mutateAsync(editingIdea.id);
      router.push("/profile/ideas");
    } catch {
      setSubmitError("Не удалось удалить идею. Попробуйте ещё раз.");
    }
  };

  const onSubmit = async (values: IdeaFormValues) => {
    setSubmitError(null);
    try {
      if (isEditMode && editingIdea) {
        const updated = await updateIdea.mutateAsync({
          id: editingIdea.id,
          data: {
            title: values.title.trim(),
            description: values.description.trim(),
            markdownContent: values.markdownContent?.trim() ?? "",
            category: values.category?.trim() ? values.category.trim() : null,
            githubUrl: values.githubUrl?.trim() ? values.githubUrl.trim() : null,
            liveUrl: values.liveUrl?.trim() ? values.liveUrl.trim() : null,
            techStack,
          },
        });
        router.push(`/profile/ideas/${updated.id}`);
        return;
      }

      const created = await createIdea.mutateAsync({
        title: values.title.trim(),
        description: values.description.trim(),
        markdownContent: values.markdownContent?.trim() ?? "",
        category: values.category?.trim() || undefined,
        githubUrl: values.githubUrl?.trim() || undefined,
        liveUrl: values.liveUrl?.trim() || undefined,
        techStack,
      });
      router.push(`/profile/ideas/${created.id}`);
    } catch {
      setSubmitError(
        "Не удалось сохранить идею. Проверьте заполненные поля и попробуйте снова.",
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
            <span>{isEditMode ? "Назад к идее" : "Все идеи"}</span>
          </Link>

          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              {isEditMode ? "Редактировать идею" : "Новая идея проекта"}
            </h1>
            <span className="text-xs text-gray-400 tabular-nums">
              {techStack.length}{" "}
              {pluralizeRu(techStack.length, [
                "технология",
                "технологии",
                "технологий",
              ])}{" "}
              · {watchedCategory || "Без категории"}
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
                  : "Опубликовать идею"}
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
        {/* Main Idea Writing Canvas (Left) */}
        <div className="xl:col-span-8 space-y-5 min-w-0">
          {/* Title & Description Card */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="idea-title"
                  className="text-xs font-medium text-gray-300"
                >
                  Название идеи <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-xs tabular-nums ${
                    watchedTitle.length > 120
                      ? "text-rose-400"
                      : "text-gray-500"
                  }`}
                >
                  {watchedTitle.length}/120
                </span>
              </div>

              <PrimaryInput
                id="idea-title"
                type="text"
                maxLength={140}
                disabled={isPending}
                aria-invalid={Boolean(errors.title)}
                error={errors.title?.message}
                placeholder="Например: DevPulse — трекер командных спринтов"
                {...register("title")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-base sm:text-lg font-medium text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="idea-description"
                  className="text-xs font-medium text-gray-300"
                >
                  Краткое описание <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-xs tabular-nums ${
                    watchedDescription.length > 500
                      ? "text-rose-400"
                      : "text-gray-500"
                  }`}
                >
                  {watchedDescription.length}/500
                </span>
              </div>

              <PrimaryTextarea
                id="idea-description"
                rows={3}
                maxLength={500}
                disabled={isPending}
                aria-invalid={Boolean(errors.description)}
                error={errors.description?.message}
                placeholder="Коротко сформулируйте суть идеи для карточки и списка (1–3 предложения)..."
                {...register("description")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition resize-y min-h-[96px] leading-relaxed"
              />
              <p className="text-xs text-gray-500">
                Короткий анонс отображается в карточках и в шапке страницы идеи.
              </p>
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
                  maxLength={50000}
                  placeholder="Подробно распишите проблему, решение, архитектуру, MVP и планы развития в формате Markdown..."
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
                Необязательно, но проекты с открытым кодом или живым прототипом
                проще оценить.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="idea-github"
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
                  id="idea-github"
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
                    htmlFor="idea-live"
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
                  id="idea-live"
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
        </div>

        {/* Settings Sidebar (Right) */}
        <aside className="xl:col-span-4 space-y-5 xl:sticky xl:top-4">
          <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-5">
            {/* Category via ComboBox */}
            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-gray-300">
                Категория{" "}
                <span className="text-gray-500 font-normal">
                  (необязательно)
                </span>
              </span>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <PrimaryComboBox
                    data={IDEA_CATEGORY_OPTIONS}
                    value={{ category: field.value ?? "" }}
                    onChange={(patch) => field.onChange(patch.category ?? "")}
                    fieldName="category"
                    placeholder="Без категории"
                    disabled={isPending}
                  />
                )}
              />
            </div>

            {/* Tech Stack */}
            <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
              <label className="block text-xs font-medium text-gray-300">
                Стек технологий{" "}
                <span className="text-gray-500 font-normal tabular-nums">
                  ({techStack.length}/15)
                </span>
              </label>

              <div className="flex flex-wrap gap-1.5">
                {IDEA_TECH_PRESETS.map((tech) => {
                  const active = techStack.includes(tech);
                  return (
                    <button
                      key={tech}
                      type="button"
                      disabled={isPending || (!active && techStack.length >= 15)}
                      aria-pressed={active}
                      onClick={() => toggleTech(tech)}
                      className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs border transition whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                        active
                          ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                          : "bg-white/[0.03] border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}

                {techStack
                  .filter(
                    (t) =>
                      !(IDEA_TECH_PRESETS as readonly string[]).includes(t),
                  )
                  .map((custom) => (
                    <button
                      key={custom}
                      type="button"
                      disabled={isPending}
                      aria-pressed="true"
                      onClick={() => toggleTech(custom)}
                      className="min-h-[32px] px-2.5 py-1 rounded-lg text-xs border bg-blue-500/20 border-blue-500/40 text-blue-300 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50"
                    >
                      <span>{custom}</span>
                      <FiX className="w-3 h-3" />
                    </button>
                  ))}
              </div>

              <div className="flex items-start gap-2">
                <div className="flex-1 min-w-0">
                  <PrimaryInput
                    type="text"
                    disabled={isPending || techStack.length >= 15}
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
                    isPending || !techInput.trim() || techStack.length >= 15
                  }
                  aria-label="Добавить технологию"
                  className="min-w-[36px] min-h-[34px] px-2.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-gray-300 disabled:opacity-30 cursor-pointer flex items-center justify-center shrink-0"
                >
                  <FiPlus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Delete Section (Edit Mode) */}
            {isEditMode && editingIdea && (
              <div className="pt-4 border-t border-white/[0.08]">
                {confirmDelete ? (
                  <div className="space-y-2.5">
                    <p className="text-xs text-gray-300">
                      Удалить идею без возможности восстановления?
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={handleDelete}
                        className="flex-1 min-h-[38px] px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-medium transition cursor-pointer"
                      >
                        {deleteIdea.isPending ? "Удаление..." : "Да, удалить"}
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
                    <span>Удалить идею</span>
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

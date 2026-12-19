"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type KeyboardEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  FiArrowLeft,
  FiCheck,
  FiColumns,
  FiEdit3,
  FiEye,
  FiGlobe,
  FiImage,
  FiLoader,
  FiLock,
  FiPlus,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import {
  useCreateArticle,
  useDeleteArticle,
  useGetArticleById,
  useUpdateArticle,
} from "@/api/articles/articles.hooks";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";

import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  articleFormSchema,
  type ArticleFormValues,
} from "@/schemas/article.schema";
import {
  ARTICLE_CATEGORIES,
  ARTICLE_TAG_PRESETS,
  DEFAULT_ARTICLE_TEMPLATE,
  pluralizeRu,
} from "./constants";
import PrimaryComboBox from "../ui/selects/PrimaryComboBox";

const ARTICLE_CATEGORY_OPTIONS = [
  { value: "", label: "Без категории" },
  ...ARTICLE_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  })),
];

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), {
  ssr: false,
  loading: () => (
    <SkeletonFactory type="editor.markdown"  />
  ),
});

const isValidHttpUrl = (value: string) => {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

interface ArticleEditorPageContainerProps {
  articleId?: string;
}

export const ArticleEditorPageContainer = ({
  articleId,
}: ArticleEditorPageContainerProps) => {
  const router = useRouter();
  const { user, isFetched: isUserFetched } = useAppUserData();
  const isEditMode = Boolean(articleId);

  const {
    data: editingArticle,
    isLoading: isArticleLoading,
    isError: isArticleError,
    refetch: refetchArticle,
  } = useGetArticleById(articleId ?? "");

  const createArticle = useCreateArticle();
  const updateArticle = useUpdateArticle();
  const deleteArticle = useDeleteArticle();

  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [failedPreviewUrl, setFailedPreviewUrl] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [editorMode, setEditorMode] = useState<"live" | "edit" | "preview">(
    "live",
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ArticleFormValues>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      title: "",
      description: "",
      markdownContent: DEFAULT_ARTICLE_TEMPLATE,
      category: "",
      coverUrl: "",
      isPublished: true,
    },
  });

  const watchedTitle = watch("title") ?? "";
  const watchedDescription = watch("description") ?? "";
  const watchedCoverUrl = watch("coverUrl")?.trim() ?? "";
  const currentContent = watch("markdownContent") ?? "";
  const isPublishedValue = watch("isPublished");

  const isPending =
    isSubmitting ||
    createArticle.isPending ||
    updateArticle.isPending ||
    deleteArticle.isPending;

  useEffect(() => {
    if (!isEditMode || !editingArticle) return;

    reset({
      title: editingArticle.title,
      description: editingArticle.description ?? "",
      markdownContent:
        editingArticle.markdownContent || editingArticle.content || "",
      category: editingArticle.category ?? "",
      coverUrl: editingArticle.coverUrl ?? "",
      isPublished: editingArticle.isPublished,
    });
    setTags(editingArticle.tags ?? []);
    setTagInput("");
    setFailedPreviewUrl(null);
  }, [isEditMode, editingArticle, reset]);

  if (isEditMode && (isArticleLoading || !isUserFetched)) {
    return <SkeletonFactory type="articles.editor" />;
  }

  if (isEditMode && (isArticleError || !editingArticle)) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить статью для редактирования. Возможно, она была
            удалена или у вас нет доступа к этому черновику.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => refetchArticle()}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
            >
              Повторить
            </button>
            <Link
              href="/profile/articles"
              className="px-4 py-2 rounded-xl border border-white/10 text-sm text-gray-300 hover:text-white hover:bg-white/[0.04] transition"
            >
              К списку статей
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const canManage =
    !isEditMode ||
    (Boolean(editingArticle) &&
      (user?.id === editingArticle?.authorId || user?.role === "ADMIN"));

  if (isEditMode && editingArticle && !canManage) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            У вас нет прав для редактирования этой статьи.
          </p>
          <Link
            href={`/profile/articles/${editingArticle.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Вернуться к статье</span>
          </Link>
        </div>
      </div>
    );
  }

  const cancelHref =
    isEditMode && editingArticle
      ? `/profile/articles/${editingArticle.id}`
      : "/profile/articles";

  const wordsCount = currentContent.trim().split(/\s+/).filter(Boolean).length;
  const estimatedMinutes = Math.max(1, Math.ceil(wordsCount / 200));

  const previewError = Boolean(watchedCoverUrl) && failedPreviewUrl === watchedCoverUrl;
  const canShowPreview =
    Boolean(watchedCoverUrl) &&
    isValidHttpUrl(watchedCoverUrl) &&
    !previewError;

  const toggleTag = (tag: string) => {
    if (isPending) return;
    setTags((prev) =>
      prev.includes(tag)
        ? prev.filter((item) => item !== tag)
        : prev.length < 10
          ? [...prev, tag]
          : prev,
    );
  };

  const addCustomTag = () => {
    if (isPending) return;
    const trimmed = tagInput.trim();
    if (!trimmed) return;
    const exists = tags.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase(),
    );
    if (!exists && tags.length < 10) {
      setTags((prev) => [...prev, trimmed]);
    }
    setTagInput("");
  };

  const handleTagInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomTag();
    }
  };

  const handleDelete = async () => {
    if (!editingArticle || isPending) return;
    setSubmitError(null);
    try {
      await deleteArticle.mutateAsync(editingArticle.id);
      router.push("/profile/articles");
    } catch {
      setSubmitError("Не удалось удалить статью. Попробуйте ещё раз.");
    }
  };

  const onSubmit = async (values: ArticleFormValues) => {
    setSubmitError(null);
    try {
      if (isEditMode && editingArticle) {
        const updated = await updateArticle.mutateAsync({
          id: editingArticle.id,
          data: {
            title: values.title.trim(),
            description: values.description?.trim()
              ? values.description.trim()
              : null,
            markdownContent: values.markdownContent.trim(),
            category: values.category?.trim() ? values.category.trim() : null,
            coverUrl: values.coverUrl?.trim() ? values.coverUrl.trim() : null,
            tags,
            isPublished: values.isPublished,
          },
        });
        router.push(`/profile/articles/${updated.id}`);
        return;
      }

      const created = await createArticle.mutateAsync({
        title: values.title.trim(),
        description: values.description?.trim() || undefined,
        markdownContent: values.markdownContent.trim(),
        category: values.category?.trim() || undefined,
        coverUrl: values.coverUrl?.trim() || undefined,
        tags,
        isPublished: values.isPublished,
      });
      router.push(`/profile/articles/${created.id}`);
    } catch {
      setSubmitError(
        "Не удалось сохранить статью. Проверьте заполненные поля и попробуйте снова.",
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
            <span>{isEditMode ? "Назад к статье" : "Все статьи"}</span>
          </Link>

          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              {isEditMode ? "Редактировать статью" : "Новая статья"}
            </h1>
            <span className="text-xs text-gray-400 tabular-nums">
              {wordsCount}{" "}
              {pluralizeRu(wordsCount, ["слово", "слова", "слов"])} · ~
              {estimatedMinutes} мин чтения ·{" "}
              {isPublishedValue ? "Публикация" : "Черновик"}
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
                  : isPublishedValue
                    ? "Опубликовать статью"
                    : "Сохранить черновик"}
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
        {/* Writing Canvas (Left / Main) */}
        <div className="xl:col-span-8 space-y-5 min-w-0">
          {/* Title & Description Card */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="article-title"
                  className="text-xs font-medium text-gray-300"
                >
                  Заголовок статьи <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-xs tabular-nums ${
                    watchedTitle.length > 160
                      ? "text-rose-400"
                      : "text-gray-500"
                  }`}
                >
                  {watchedTitle.length}/160
                </span>
              </div>
              <PrimaryInput
                id="article-title"
                type="text"
                maxLength={180}
                disabled={isPending}
                aria-invalid={Boolean(errors.title)}
                error={errors.title?.message}
                placeholder="Например: Как мы настроили кэширование в Next.js и ускорили API"
                {...register("title")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-base sm:text-lg font-medium text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="article-description"
                  className="text-xs font-medium text-gray-300"
                >
                  Краткий анонс{" "}
                  <span className="text-gray-500 font-normal">
                    (необязательно)
                  </span>
                </label>
                <span
                  className={`text-xs tabular-nums ${
                    watchedDescription.length > 400
                      ? "text-rose-400"
                      : "text-gray-500"
                  }`}
                >
                  {watchedDescription.length}/400
                </span>
              </div>
              <PrimaryTextarea
                id="article-description"
                required={false}
                rows={2}
                disabled={isPending}
                aria-invalid={Boolean(errors.description)}
                error={errors.description?.message}
                placeholder="1–2 предложения, которые отобразятся в ленте статей и под заголовком..."
                {...register("description")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition resize-y min-h-[68px]"
              />
            </div>
          </section>

          {/* Markdown Editor Surface */}
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <label className="block text-sm font-medium text-white">
                  Текст статьи (Markdown){" "}
                  <span className="text-rose-400">*</span>
                </label>
                <p className="text-xs text-gray-400">
                  Поддерживаются заголовки, списки, ссылки, цитаты и блоки кода.
                </p>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/30 border border-white/10">
                <button
                  type="button"
                  onClick={() => setEditorMode("edit")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 ${
                    editorMode === "edit"
                      ? "bg-blue-600/25 text-blue-300"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <FiEdit3 className="w-3.5 h-3.5" />
                  <span>Редактор</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode("live")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 max-sm:hidden ${
                    editorMode === "live"
                      ? "bg-blue-600/25 text-blue-300"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <FiColumns className="w-3.5 h-3.5" />
                  <span>Сплит</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode("preview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 ${
                    editorMode === "preview"
                      ? "bg-blue-600/25 text-blue-300"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <FiEye className="w-3.5 h-3.5" />
                  <span>Превью</span>
                </button>
              </div>
            </div>

            <div data-color-mode="dark" className="rounded-xl overflow-hidden">
              <Controller
                control={control}
                name="markdownContent"
                render={({ field }) => (
                  <MDEditor
                    value={field.value}
                    onChange={(val) => field.onChange(val || "")}
                    height={520}
                    preview={editorMode}
                    visibleDragbar={true}
                    className={`
                      !bg-black/30 !border !border-white/10 rounded-xl
                      [&_.w-md-editor-toolbar]:!bg-gray-900/90 [&_.w-md-editor-toolbar]:!border-white/10
                      [&_.w-md-editor-toolbar_button]:!text-gray-400 [&_.w-md-editor-toolbar_button:hover]:!text-white
                      [&_.w-md-editor-toolbar_button.active]:!text-blue-400
                      [&_.w-md-editor-text]:!bg-transparent
                      [&_.w-md-editor-text-input]:!text-gray-100
                      [&_.w-md-editor-preview]:!bg-black/20 [&_.w-md-editor-preview]:!text-gray-200
                      [&_.wmde-markdown]:!bg-transparent [&_.wmde-markdown]:!text-gray-200
                      [&_.wmde-markdown_h1]:!text-white [&_.wmde-markdown_h2]:!text-white
                      [&_.wmde-markdown_a]:!text-blue-400
                      [&_.wmde-markdown_code]:!bg-white/10 [&_.wmde-markdown_code]:!text-sky-300
                      [&_.wmde-markdown_pre]:!bg-[#0d1117]
                    `}
                  />
                )}
              />
            </div>

            {errors.markdownContent && (
              <p className="text-xs text-rose-400">
                {errors.markdownContent.message}
              </p>
            )}
          </section>
        </div>

        {/* Settings Sidebar (Right) */}
        <aside className="xl:col-span-4 space-y-5 xl:sticky xl:top-4">
          <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-5">
            {/* Visibility Toggle */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-gray-300">
                Видимость статьи
              </span>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/30 border border-white/10">
                <button
                  type="button"
                  disabled={isPending}
                  aria-pressed={Boolean(isPublishedValue)}
                  onClick={() =>
                    setValue("isPublished", true, { shouldDirty: true })
                  }
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                    isPublishedValue
                      ? "bg-blue-600/25 text-blue-300 border border-blue-500/35"
                      : "text-gray-400 hover:text-white border border-transparent"
                  }`}
                >
                  <FiGlobe className="w-3.5 h-3.5" />
                  <span>Опубликовать</span>
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  aria-pressed={!isPublishedValue}
                  onClick={() =>
                    setValue("isPublished", false, { shouldDirty: true })
                  }
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                    !isPublishedValue
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/35"
                      : "text-gray-400 hover:text-white border border-transparent"
                  }`}
                >
                  <FiLock className="w-3.5 h-3.5" />
                  <span>Черновик</span>
                </button>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                {isPublishedValue
                  ? "Статья будет видна всем участникам в общей ленте и вашем профиле."
                  : "Черновик виден только вам в разделе статей по фильтру черновиков."}
              </p>
            </div>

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
                    data={ARTICLE_CATEGORY_OPTIONS}
                    value={{ category: field.value ?? "" }}
                    onChange={(patch) => field.onChange(patch.category ?? "")}
                    fieldName="category"
                    placeholder="Без категории"
                    disabled={isPending}
                  />
                )}
              />
            </div>

            {/* Cover URL + Preview */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="article-cover"
                  className="text-xs font-medium text-gray-300"
                >
                  URL обложки{" "}
                  <span className="text-gray-500 font-normal">
                    (необязательно)
                  </span>
                </label>
                {watchedCoverUrl && (
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() =>
                      setValue("coverUrl", "", {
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

              <PrimaryInput
                id="article-cover"
                type="url"
                disabled={isPending}
                aria-invalid={Boolean(errors.coverUrl)}
                error={errors.coverUrl?.message}
                placeholder="https://example.com/cover.png"
                {...register("coverUrl")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />

              {watchedCoverUrl && (
                <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-black/30">
                  {canShowPreview ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={watchedCoverUrl}
                        alt="Превью обложки"
                        fill
                        unoptimized
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, 480px"
                        referrerPolicy="no-referrer"
                        onError={() => setFailedPreviewUrl(watchedCoverUrl)}
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-24 px-3 flex items-center justify-center gap-2 text-xs text-gray-400 text-center">
                      <FiImage className="w-4 h-4 shrink-0" />
                      <span>
                        {previewError
                          ? "Не удалось загрузить превью по этой ссылке"
                          : "Укажите корректный URL для предпросмотра"}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Tags */}
            <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
              <label className="block text-xs font-medium text-gray-300">
                Теги{" "}
                <span className="text-gray-500 font-normal tabular-nums">
                  ({tags.length}/10)
                </span>
              </label>

              <div className="flex flex-wrap gap-1.5">
                {ARTICLE_TAG_PRESETS.map((tag) => {
                  const active = tags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      disabled={isPending || (!active && tags.length >= 10)}
                      aria-pressed={active}
                      onClick={() => toggleTag(tag)}
                      className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs border transition whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                        active
                          ? "bg-blue-500/20 border-blue-500/40 text-blue-300"
                          : "bg-white/[0.03] border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}

                {tags
                  .filter(
                    (t) =>
                      !(ARTICLE_TAG_PRESETS as readonly string[]).includes(t),
                  )
                  .map((custom) => (
                    <button
                      key={custom}
                      type="button"
                      disabled={isPending}
                      aria-pressed="true"
                      onClick={() => toggleTag(custom)}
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
                    disabled={isPending || tags.length >= 10}
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagInputKeyDown}
                    aria-label="Свой тег"
                    placeholder="Свой тег (Enter)..."
                    className="w-full rounded-lg bg-black/30 border border-white/10 px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-50 transition"
                  />
                </div>
                <button
                  type="button"
                  onClick={addCustomTag}
                  disabled={isPending || !tagInput.trim() || tags.length >= 10}
                  aria-label="Добавить тег"
                  className="min-w-[36px] min-h-[34px] px-2.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-gray-300 disabled:opacity-30 cursor-pointer flex items-center justify-center shrink-0"
                >
                  <FiPlus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Delete Section (Edit Mode) */}
            {isEditMode && editingArticle && (
              <div className="pt-4 border-t border-white/[0.08]">
                {confirmDelete ? (
                  <div className="space-y-2.5">
                    <p className="text-xs text-gray-300">
                      Удалить статью без возможности восстановления?
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={handleDelete}
                        className="flex-1 min-h-[38px] px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-medium transition cursor-pointer"
                      >
                        {deleteArticle.isPending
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
                    <span>Удалить статью</span>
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
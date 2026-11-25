"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type KeyboardEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { FiColumns, FiEdit3, FiEye, FiPlus, FiX } from "react-icons/fi";
import { z } from "zod";
import { useCreateArticle, useUpdateArticle } from "@/api/articles/articles.hooks";
import type { Article } from "@/api/articles/types";
import {
  ARTICLE_CATEGORIES,
  ARTICLE_TAG_PRESETS,
  DEFAULT_ARTICLE_TEMPLATE,
} from "./constants";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), {
  ssr: false,
  loading: () => (
    <div className="h-[340px] rounded-xl border border-white/10 bg-black/30 skeleton-shimmer" />
  ),
});

const isValidOptionalHttpUrl = (value?: string) => {
  if (!value || value.trim() === "") return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const articleFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Заголовок должен содержать минимум 3 символа")
    .max(160, "Максимум 160 символов"),
  summary: z
    .string()
    .trim()
    .max(400, "Анонс не должен превышать 400 символов")
    .optional(),
  content: z
    .string()
    .trim()
    .min(20, "Напишите статью подробнее (минимум 20 символов)")
    .max(50000, "Максимум 50 000 символов"),
  category: z.string().optional(),
  coverUrl: z
    .string()
    .optional()
    .refine(isValidOptionalHttpUrl, {
      message: "Укажите корректный URL изображения (https://...)",
    }),
  isPublished: z.boolean(),
});

type ArticleFormValues = z.infer<typeof articleFormSchema>;

interface ArticleFormModalProps {
  isOpen: boolean;
  editingArticle: Article | null;
  onClose: () => void;
}

export const ArticleFormModal = ({
  isOpen,
  editingArticle,
  onClose,
}: ArticleFormModalProps) => {
  const createArticle = useCreateArticle();
  const updateArticle = useUpdateArticle();

  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [editorMode, setEditorMode] = useState<"live" | "edit" | "preview">(
    "live",
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ArticleFormValues>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      title: "",
      summary: "",
      content: DEFAULT_ARTICLE_TEMPLATE,
      category: "",
      coverUrl: "",
      isPublished: true,
    },
  });

  const currentContent = watch("content") ?? "";
  const isPublishedValue = watch("isPublished");

  useEffect(() => {
    if (!isOpen) return;

    if (editingArticle) {
      reset({
        title: editingArticle.title,
        summary: editingArticle.summary ?? "",
        content: editingArticle.content,
        category: editingArticle.category ?? "",
        coverUrl: editingArticle.coverUrl ?? "",
        isPublished: editingArticle.isPublished,
      });
      setTags(editingArticle.tags ?? []);
    } else {
      reset({
        title: "",
        summary: "",
        content: DEFAULT_ARTICLE_TEMPLATE,
        category: "",
        coverUrl: "",
        isPublished: true,
      });
      setTags([]);
    }
    setTagInput("");
  }, [isOpen, editingArticle, reset]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent | globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isPending =
    isSubmitting || createArticle.isPending || updateArticle.isPending;

  const estimatedMinutes = Math.max(
    1,
    Math.ceil(currentContent.trim().split(/\s+/).filter(Boolean).length / 200),
  );

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const addCustomTag = () => {
    const trimmed = tagInput.trim();
    if (!trimmed) return;
    if (!tags.includes(trimmed) && tags.length < 10) {
      setTags((prev) => [...prev, trimmed]);
    }
    setTagInput("");
  };

  const onSubmit = async (values: ArticleFormValues) => {
    if (editingArticle) {
      await updateArticle.mutateAsync({
        id: editingArticle.id,
        data: {
          title: values.title.trim(),
          summary: values.summary?.trim() ? values.summary.trim() : null,
          content: values.content.trim(),
          category: values.category?.trim() ? values.category.trim() : null,
          coverUrl: values.coverUrl?.trim() ? values.coverUrl.trim() : null,
          tags,
          isPublished: values.isPublished,
        },
      });
    } else {
      await createArticle.mutateAsync({
        title: values.title.trim(),
        summary: values.summary?.trim() || undefined,
        content: values.content.trim(),
        category: values.category?.trim() || undefined,
        coverUrl: values.coverUrl?.trim() || undefined,
        tags,
        isPublished: values.isPublished,
      });
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[var(--card-modal)] border border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/[0.08] shrink-0">
          <div>
            <h2
              id="article-modal-title"
              className="text-lg font-semibold text-white"
            >
              {editingArticle ? "Редактировать статью" : "Написать статью"}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Поддерживается разметка Markdown: заголовки, списки, цитаты и блоки кода.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть модальное окно"
            className="w-9 h-9 flex items-center justify-center rounded-xl text-gray-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex-1 overflow-y-auto custom-scroll p-5 sm:p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Заголовок статьи <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              placeholder="Например: Как мы настроили кэширование в Next.js и ускорили API"
              {...register("title")}
              className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
            />
            {errors.title && (
              <p className="text-xs text-rose-400 mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Краткий анонс{" "}
              <span className="text-gray-500 font-normal">(необязательно)</span>
            </label>
            <input
              type="text"
              placeholder="1–2 предложения, которые отобразятся в ленте статей..."
              {...register("summary")}
              className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
            />
            {errors.summary && (
              <p className="text-xs text-rose-400 mt-1">
                {errors.summary.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Категория{" "}
                <span className="text-gray-500 font-normal">(необязательно)</span>
              </label>
              <select
                {...register("category")}
                className="select-input-primary w-full rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/60 transition"
              >
                <option value="">Без категории</option>
                {ARTICLE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                URL обложки{" "}
                <span className="text-gray-500 font-normal">(необязательно)</span>
              </label>
              <input
                type="url"
                placeholder="https://example.com/cover.png"
                {...register("coverUrl")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
              />
              {errors.coverUrl && (
                <p className="text-xs text-rose-400 mt-1">
                  {errors.coverUrl.message}
                </p>
              )}
            </div>
          </div>

          {/* Markdown Editor Section */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <label className="text-xs font-medium text-gray-300">
                  Текст статьи (Markdown) <span className="text-rose-400">*</span>
                </label>
                <span className="text-[11px] text-gray-500 tabular-nums">
                  ~{estimatedMinutes} мин чтения
                </span>
              </div>

              <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-black/30 border border-white/10">
                <button
                  type="button"
                  onClick={() => setEditorMode("edit")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition cursor-pointer whitespace-nowrap ${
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
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition cursor-pointer whitespace-nowrap max-sm:hidden ${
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
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition cursor-pointer whitespace-nowrap ${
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
                name="content"
                render={({ field }) => (
                  <MDEditor
                    value={field.value}
                    onChange={(val) => field.onChange(val || "")}
                    height={360}
                    preview={editorMode}
                    visibleDragbar={false}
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

            {errors.content && (
              <p className="text-xs text-rose-400">{errors.content.message}</p>
            )}
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-300">
              Теги{" "}
              <span className="text-gray-500 font-normal">(необязательно)</span>
            </label>

            <div className="flex flex-wrap gap-1.5">
              {ARTICLE_TAG_PRESETS.map((tag) => {
                const active = tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-2.5 py-1 rounded-lg text-xs border transition cursor-pointer ${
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
                  (t) => !(ARTICLE_TAG_PRESETS as readonly string[]).includes(t),
                )
                .map((custom) => (
                  <button
                    key={custom}
                    type="button"
                    onClick={() => toggleTag(custom)}
                    className="px-2.5 py-1 rounded-lg text-xs border bg-blue-500/20 border-blue-500/40 text-blue-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{custom}</span>
                    <FiX className="w-3 h-3" />
                  </button>
                ))}
            </div>

            <div className="flex gap-2 max-w-xs">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomTag();
                  }
                }}
                placeholder="Свой тег (Enter)..."
                className="flex-1 rounded-lg bg-black/30 border border-white/10 px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60"
              />
              <button
                type="button"
                onClick={addCustomTag}
                disabled={!tagInput.trim()}
                aria-label="Добавить тег"
                className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-gray-300 disabled:opacity-30 cursor-pointer"
              >
                <FiPlus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Footer: Publish checkbox + Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
            <label className="inline-flex items-center gap-2.5 text-xs text-gray-300 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("isPublished")}
                className="w-4 h-4 rounded border-white/20 bg-black/40 text-blue-600 focus:ring-blue-500/40"
              />
              <span>
                {isPublishedValue
                  ? "Опубликовать сразу для всех участников"
                  : "Сохранить как личный черновик"}
              </span>
            </label>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-5 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 transition cursor-pointer whitespace-nowrap"
              >
                {isPending
                  ? "Сохранение..."
                  : editingArticle
                    ? "Сохранить изменения"
                    : isPublishedValue
                      ? "Опубликовать статью"
                      : "Сохранить черновик"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

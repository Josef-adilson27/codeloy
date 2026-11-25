"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FiPlus, FiX } from "react-icons/fi";
import { z } from "zod";
import { useCreateIdea, useUpdateIdea } from "@/api/ideas/ideas.hooks";
import type { IdeaProject } from "@/api/ideas/types";
import { IDEA_CATEGORIES, IDEA_TECH_PRESETS } from "./constants";

const isValidOptionalHttpUrl = (value?: string) => {
  if (!value || value.trim() === "") return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const ideaFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Минимум 2 символа")
    .max(120, "Максимум 120 символов"),
  description: z
    .string()
    .trim()
    .min(10, "Опишите идею подробнее (минимум 10 символов)")
    .max(5000, "Максимум 5000 символов"),
  category: z.string().optional(),
  githubUrl: z
    .string()
    .optional()
    .refine(isValidOptionalHttpUrl, {
      message: "Укажите корректный URL (https://...)",
    }),
  liveUrl: z
    .string()
    .optional()
    .refine(isValidOptionalHttpUrl, {
      message: "Укажите корректный URL (https://...)",
    }),
  imageUrl: z
    .string()
    .optional()
    .refine(isValidOptionalHttpUrl, {
      message: "Укажите корректный URL изображения (https://...)",
    }),
});

type IdeaFormValues = z.infer<typeof ideaFormSchema>;

interface IdeaFormModalProps {
  isOpen: boolean;
  editingIdea: IdeaProject | null;
  onClose: () => void;
}

export const IdeaFormModal = ({
  isOpen,
  editingIdea,
  onClose,
}: IdeaFormModalProps) => {
  const createIdea = useCreateIdea();
  const updateIdea = useUpdateIdea();

  const [techStack, setTechStack] = useState<string[]>([]);
  const [techInput, setTechInput] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IdeaFormValues>({
    resolver: zodResolver(ideaFormSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      githubUrl: "",
      liveUrl: "",
      imageUrl: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;

    if (editingIdea) {
      reset({
        title: editingIdea.title,
        description: editingIdea.description,
        category: editingIdea.category ?? "",
        githubUrl: editingIdea.githubUrl ?? "",
        liveUrl: editingIdea.liveUrl ?? "",
        imageUrl: editingIdea.imageUrl ?? "",
      });
      setTechStack(editingIdea.techStack ?? []);
    } else {
      reset({
        title: "",
        description: "",
        category: "",
        githubUrl: "",
        liveUrl: "",
        imageUrl: "",
      });
      setTechStack([]);
    }
    setTechInput("");
  }, [isOpen, editingIdea, reset]);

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
    isSubmitting || createIdea.isPending || updateIdea.isPending;

  const toggleTech = (tech: string) => {
    setTechStack((prev) =>
      prev.includes(tech) ? prev.filter((item) => item !== tech) : [...prev, tech],
    );
  };

  const addCustomTech = () => {
    const trimmed = techInput.trim();
    if (!trimmed) return;
    if (!techStack.includes(trimmed) && techStack.length < 15) {
      setTechStack((prev) => [...prev, trimmed]);
    }
    setTechInput("");
  };

  const onSubmit = async (values: IdeaFormValues) => {
    if (editingIdea) {
      await updateIdea.mutateAsync({
        id: editingIdea.id,
        data: {
          title: values.title.trim(),
          description: values.description.trim(),
          category: values.category?.trim() ? values.category.trim() : null,
          githubUrl: values.githubUrl?.trim() ? values.githubUrl.trim() : null,
          liveUrl: values.liveUrl?.trim() ? values.liveUrl.trim() : null,
          imageUrl: values.imageUrl?.trim() ? values.imageUrl.trim() : null,
          techStack,
        },
      });
    } else {
      await createIdea.mutateAsync({
        title: values.title.trim(),
        description: values.description.trim(),
        category: values.category?.trim() || undefined,
        githubUrl: values.githubUrl?.trim() || undefined,
        liveUrl: values.liveUrl?.trim() || undefined,
        imageUrl: values.imageUrl?.trim() || undefined,
        techStack,
      });
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="idea-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-[var(--card-modal)] border border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] shrink-0">
          <div>
            <h2
              id="idea-modal-title"
              className="text-lg font-semibold text-white"
            >
              {editingIdea ? "Редактировать проект" : "Добавить свой проект"}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Укажите описание и ссылки на код или демо — участники смогут оценить и обсудить проект.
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

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex-1 overflow-y-auto custom-scroll p-6 space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Название проекта <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              placeholder="Например: DevPulse — трекер командных спринтов"
              {...register("title")}
              className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
            />
            {errors.title && (
              <p className="text-xs text-rose-400 mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Описание <span className="text-rose-400">*</span>
            </label>
            <textarea
              rows={4}
              placeholder="Расскажите, какую задачу решает проект, что уже реализовано и какие фичи планируются..."
              {...register("description")}
              className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition resize-y"
            />
            {errors.description && (
              <p className="text-xs text-rose-400 mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                GitHub URL{" "}
                <span className="text-gray-500 font-normal">(необязательно)</span>
              </label>
              <input
                type="url"
                placeholder="https://github.com/user/repo"
                {...register("githubUrl")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
              />
              {errors.githubUrl && (
                <p className="text-xs text-rose-400 mt-1">
                  {errors.githubUrl.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Live URL{" "}
                <span className="text-gray-500 font-normal">(необязательно)</span>
              </label>
              <input
                type="url"
                placeholder="https://my-project.vercel.app"
                {...register("liveUrl")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
              />
              {errors.liveUrl && (
                <p className="text-xs text-rose-400 mt-1">
                  {errors.liveUrl.message}
                </p>
              )}
            </div>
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
                {IDEA_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Обложка / превью URL{" "}
                <span className="text-gray-500 font-normal">(необязательно)</span>
              </label>
              <input
                type="url"
                placeholder="https://example.com/preview.png"
                {...register("imageUrl")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition"
              />
              {errors.imageUrl && (
                <p className="text-xs text-rose-400 mt-1">
                  {errors.imageUrl.message}
                </p>
              )}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-gray-300">
              Стек технологий{" "}
              <span className="text-gray-500 font-normal">(необязательно)</span>
            </label>

            <div className="flex flex-wrap gap-1.5">
              {IDEA_TECH_PRESETS.map((tech) => {
                const active = techStack.includes(tech);
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleTech(tech)}
                    className={`px-2.5 py-1 rounded-lg text-xs border transition cursor-pointer ${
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
                    onClick={() => toggleTech(custom)}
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
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomTech();
                  }
                }}
                placeholder="Своя технология (Enter)..."
                className="flex-1 rounded-lg bg-black/30 border border-white/10 px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60"
              />
              <button
                type="button"
                onClick={addCustomTech}
                disabled={!techInput.trim()}
                aria-label="Добавить технологию"
                className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-gray-300 disabled:opacity-30 cursor-pointer"
              >
                <FiPlus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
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
              className="px-5 py-2 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 transition cursor-pointer"
            >
              {isPending
                ? "Сохранение..."
                : editingIdea
                  ? "Сохранить изменения"
                  : "Опубликовать проект"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

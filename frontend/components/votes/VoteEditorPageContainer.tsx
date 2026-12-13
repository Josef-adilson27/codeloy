"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type KeyboardEvent } from "react";
import { useForm } from "react-hook-form";
import {
  FiArrowLeft,
  FiCheck,
  FiLoader,
  FiPlus,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import {
  useCreateVotingProject,
  useDeleteVotingProject,
  useGetVotingProjectById,
  useUpdateVote,
} from "@/api/project-votes_api/project_votes.hooks";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryTextarea } from "@/components/ui/inputs/PrimaryTextarea";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  votingFormSchema,
  type VotingFormValues,
} from "@/schemas/voting.schema";
import { VOTE_TECH_PRESETS, getVoteTitle, pluralizeRu } from "./constants";

interface VoteEditorPageContainerProps {
  voteId?: string;
}

const MAX_TECH_STACK = 15;

export const VoteEditorPageContainer = ({
  voteId,
}: VoteEditorPageContainerProps) => {
  const router = useRouter();
  const { user } = useAppUserData();
  const isEditMode = Boolean(voteId);

  const {
    data: editingVote,
    isLoading: isVoteLoading,
    isError: isVoteError,
    refetch: refetchVote,
  } = useGetVotingProjectById(voteId ?? "");

  const createVote = useCreateVotingProject();
  const updateVote = useUpdateVote();
  const deleteVote = useDeleteVotingProject();

  const [techStack, setTechStack] = useState<string[]>([]);
  const [techInput, setTechInput] = useState("");
  const [techError, setTechError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<VotingFormValues>({
    resolver: zodResolver(votingFormSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const watchedName = watch("name") ?? "";
  const watchedDescription = watch("description") ?? "";

  const isPending =
    isSubmitting ||
    createVote.isPending ||
    updateVote.isPending ||
    deleteVote.isPending;

  useEffect(() => {
    if (!isEditMode || !editingVote) return;

    reset({
      name: getVoteTitle(editingVote),
      description: editingVote.description ?? "",
    });
    setTechStack(editingVote.techStack ?? []);
    setTechInput("");
    setTechError(null);
  }, [isEditMode, editingVote, reset]);

  if (isEditMode && isVoteLoading) {
    return <SkeletonFactory type="votes.editor" />;
  }

  if (isEditMode && (isVoteError || !editingVote)) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Не удалось загрузить заявку для редактирования. Возможно, она была
            удалена или ссылка устарела.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => refetchVote()}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
            >
              Повторить
            </button>
            <Link
              href="/profile/votes"
              className="px-4 py-2 rounded-xl border border-white/10 text-sm text-gray-300 hover:text-white hover:bg-white/[0.04] transition"
            >
              К списку заявок
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const canManage =
    !isEditMode ||
    (Boolean(editingVote) &&
      (user?.id === editingVote?.initiatorId ||
        user?.id === editingVote?.initiator?.id));

  if (isEditMode && editingVote && !canManage) {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            У вас нет прав для редактирования этой заявки.
          </p>
        </div>
      </div>
    );
  }

  if (isEditMode && editingVote?.status === "LAUNCHED") {
    return (
      <div className="w-full mx-auto px-3 sm:px-4 py-10">
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-4">
          <p className="text-sm text-gray-300">
            Запущенную заявку больше нельзя редактировать.
          </p>
        </div>
      </div>
    );
  }

  const cancelHref =
    isEditMode && editingVote
      ? `/profile/votes/${editingVote.id}`
      : "/profile/votes";

  const toggleTech = (tech: string) => {
    if (isPending) return;
    setTechError(null);
    setTechStack((prev) =>
      prev.includes(tech)
        ? prev.filter((item) => item !== tech)
        : prev.length < MAX_TECH_STACK
          ? [...prev, tech]
          : prev,
    );
  };

  const addCustomTech = () => {
    if (isPending) return;
    const trimmed = techInput.trim();
    if (!trimmed) return;
    setTechError(null);
    const exists = techStack.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase(),
    );
    if (!exists && techStack.length < MAX_TECH_STACK) {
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
    if (!editingVote || isPending) return;
    setSubmitError(null);
    try {
      await deleteVote.mutateAsync(editingVote.id);
      router.push("/profile/votes");
    } catch {
      setSubmitError("Не удалось удалить заявку. Попробуйте ещё раз.");
    }
  };

  const onSubmit = async (values: VotingFormValues) => {
    setSubmitError(null);
    if (techStack.length === 0) {
      setTechError("Укажите хотя бы одну технологию из стека проекта.");
      return;
    }

    try {
      if (isEditMode && editingVote) {
        const updated = await updateVote.mutateAsync({
          id: editingVote.id,
          data: {
            name: values.name.trim(),
            description: values.description.trim(),
            techStack,
          },
        });
        router.push(`/profile/votes/${updated.id}`);
        return;
      }

      const created = await createVote.mutateAsync({
        name: values.name.trim(),
        description: values.description.trim(),
        techStack,
      });
      router.push(`/profile/votes/${created.id}`);
    } catch {
      setSubmitError(
        "Не удалось сохранить заявку. Проверьте поля или лимит активных заявок.",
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
          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              {isEditMode ? "Редактировать заявку" : "Предложить проект"}
            </h1>
            <span className="text-xs text-gray-400 tabular-nums">
              {techStack.length}{" "}
              {pluralizeRu(techStack.length, [
                "технология",
                "технологии",
                "технологий",
              ])}{" "}
              · {watchedName.length}/100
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
                  : "Создать заявку"}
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
          <section className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 sm:p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="vote-name"
                  className="text-xs font-medium text-gray-300"
                >
                  Название проекта <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-xs tabular-nums ${
                    watchedName.length > 100 ? "text-rose-400" : "text-gray-500"
                  }`}
                >
                  {watchedName.length}/100
                </span>
              </div>

              <PrimaryInput
                id="vote-name"
                type="text"
                maxLength={100}
                disabled={isPending}
                aria-invalid={Boolean(errors.name)}
                error={errors.name?.message}
                placeholder="Например: Платформа для совместных код-ревью и менторинга"
                {...register("name")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-base sm:text-lg font-medium text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="vote-description"
                  className="text-xs font-medium text-gray-300"
                >
                  Описание и задачи проекта{" "}
                  <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-xs tabular-nums ${
                    watchedDescription.length > 2000
                      ? "text-rose-400"
                      : "text-gray-500"
                  }`}
                >
                  {watchedDescription.length}/2000
                </span>
              </div>

              <PrimaryTextarea
                id="vote-description"
                rows={10}
                maxLength={2000}
                disabled={isPending}
                aria-invalid={Boolean(errors.description)}
                error={errors.description?.message}
                placeholder="Опишите цель проекта, основные модули, какие роли пригодятся в команде и ожидаемый результат..."
                {...register("description")}
                className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 disabled:opacity-60 transition resize-y min-h-[240px] leading-relaxed"
              />
              <p className="text-xs text-gray-500">
                Чёткое описание помогает тимлидам быстрее оценить масштаб и
                собрать подходящую команду.
              </p>
            </div>
          </section>
        </div>

        {/* Settings Sidebar (Right) */}
        <aside className="xl:col-span-4 space-y-5 xl:sticky xl:top-4">
          <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-5">
            {/* Tech Stack */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-gray-300">
                  Стек технологий <span className="text-rose-400">*</span>
                </span>
                <span className="text-xs text-gray-500 tabular-nums">
                  {techStack.length}/{MAX_TECH_STACK}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {VOTE_TECH_PRESETS.map((tech) => {
                  const active = techStack.includes(tech);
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
                      !(VOTE_TECH_PRESETS as readonly string[]).includes(t),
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

              {techError && (
                <p className="text-xs text-rose-400">{techError}</p>
              )}
            </div>

            {/* Rules Summary */}
            <div className="pt-4 border-t border-white/[0.08] space-y-2 text-xs text-gray-400 leading-relaxed">
              <p className="font-medium text-gray-300">Условия заявки</p>
              <ul className="list-disc list-inside space-y-1 marker:text-gray-600">
                <li>
                  При создании ваш голос за участие учитывается автоматически.
                </li>
                <li>Одновременно можно вести не более трёх активных заявок.</li>
                <li>
                  Заявка без тимлида автоматически переносится в архив через 14
                  дней.
                </li>
              </ul>
            </div>

            {/* Delete Section (Edit Mode) */}
            {isEditMode && editingVote && (
              <div className="pt-4 border-t border-white/[0.08]">
                {confirmDelete ? (
                  <div className="space-y-2.5">
                    <p className="text-xs text-gray-300">
                      Удалить заявку без возможности восстановления?
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={handleDelete}
                        className="flex-1 min-h-[38px] px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-medium transition cursor-pointer"
                      >
                        {deleteVote.isPending ? "Удаление..." : "Да, удалить"}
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
                    <span>Удалить заявку</span>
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

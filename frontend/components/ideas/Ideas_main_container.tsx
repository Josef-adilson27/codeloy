"use client";

import { useEffect, useState } from "react";
import { FiLayers, FiPlus } from "react-icons/fi";
import { useGetIdeas } from "@/api/ideas/ideas.hooks";
import type {
  IdeaProject,
  IdeaSortField,
  IdeaSortOrder,
} from "@/api/ideas/types";
import { usePagination } from "@/hooks/usePagination";
import { Pagination } from "@/components/ui/Pagination";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useDebounce } from "@/hooks/data/useDebounce";
import { IdeasGridSkeleton } from "@/components/skeletons/IdeasSkeleton";
import { pluralizeRu } from "./constants";
import { IdeaCard } from "./IdeaCard";
import { IdeasFilters } from "./IdeasFilters";

import { useModal } from "@/contexts/ModalContext";

export const IdeasMainContainer = () => {
  const { user } = useAppUserData();

  const { openModal } = useModal();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 450);

  const [category, setCategory] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<IdeaSortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<IdeaSortOrder>("desc");
  const [techStack, setTechStack] = useState<string[]>([]);
  const [onlyMine, setOnlyMine] = useState(false);
  const [hasGithub, setHasGithub] = useState(false);
  const [hasLiveUrl, setHasLiveUrl] = useState(false);

  const [selectedIdea, setSelectedIdea] = useState<IdeaProject | null>(null);

  useEffect(() => {
    if (selectedIdea) {
      openModal("ideaDetailModal", {
        idea: selectedIdea,
      });
    }
    setSelectedIdea(null);
  }, [selectedIdea, openModal]);

  const { page, limit, totalPages, setTotalItems, goToPage, resetPage } =
    usePagination({ initialPage: 1, initialLimit: 8 });

  const { data, isLoading, isFetching, isError, refetch } = useGetIdeas({
    page,
    limit,
    search: debouncedSearch || undefined,
    category: category || undefined,
    minRating: minRating > 0 ? minRating : undefined,
    techStack: techStack.length > 0 ? techStack : undefined,
    authorId: onlyMine && user?.id ? user.id : undefined,
    hasGithub: hasGithub ? true : undefined,
    hasLiveUrl: hasLiveUrl ? true : undefined,
    sortBy,
    sortOrder,
  });

  const ideas = data?.items ?? [];
  const totalItems = data?.total ?? 0;

  useEffect(() => {
    if (data?.total !== undefined) {
      setTotalItems(data.total);
    }
  }, [data?.total, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [
    debouncedSearch,
    category,
    minRating,
    techStack,
    onlyMine,
    hasGithub,
    hasLiveUrl,
    sortBy,
    sortOrder,
    resetPage,
  ]);

  const hasActiveFilters = Boolean(
    debouncedSearch ||
    category ||
    minRating > 0 ||
    techStack.length > 0 ||
    onlyMine ||
    hasGithub ||
    hasLiveUrl,
  );

  const clearFilters = () => {
    setSearchInput("");
    setCategory("");
    setMinRating(0);
    setTechStack([]);
    setOnlyMine(false);
    setHasGithub(false);
    setHasLiveUrl(false);
  };

  const toggleTech = (tech: string) => {
    setTechStack((prev) =>
      prev.includes(tech)
        ? prev.filter((item) => item !== tech)
        : [...prev, tech],
    );
  };

  const addCustomTech = (tech: string) => {
    setTechStack((prev) => (prev.includes(tech) ? prev : [...prev, tech]));
  };

  const openCreateModal = () => {
    openModal("ideaFormModal", {
      editingIdea: null,
    });
  };

  const openEditModal = (idea: IdeaProject) => {
    openModal("ideaFormModal", {
      editingIdea: idea,
    });
  };

  return (
    <div className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Идеи проектов
            </h1>
            {!isLoading && (
              <span className="text-xs text-gray-400 tabular-nums">
                · {totalItems}{" "}
                {pluralizeRu(totalItems, ["идея", "идеи", "идей"])}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-400 max-w-2xl">
            Делитесь идеями и pet-проектами, оставляйте ссылки на GitHub и демо,
            оценивайте концепции звёздочками и обсуждайте их в комментариях.
          </p>
        </div>

        <PrimaryButton
          onClick={openCreateModal}
          className="whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" />
          <span>Добавить идею</span>
        </PrimaryButton>
      </div>

      {/* Filters */}
      <IdeasFilters
        searchInput={searchInput}
        debouncedSearch={debouncedSearch}
        onSearchChange={setSearchInput}
        category={category}
        onCategoryChange={setCategory}
        minRating={minRating}
        onMinRatingChange={setMinRating}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        sortOrder={sortOrder}
        onSortOrderToggle={() =>
          setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
        }
        techStack={techStack}
        onToggleTech={toggleTech}
        onAddCustomTech={addCustomTech}
        onlyMine={onlyMine}
        onToggleOnlyMine={() => setOnlyMine((prev) => !prev)}
        hasGithub={hasGithub}
        onToggleHasGithub={() => setHasGithub((prev) => !prev)}
        hasLiveUrl={hasLiveUrl}
        onToggleHasLiveUrl={() => setHasLiveUrl((prev) => !prev)}
        hasActiveFilters={hasActiveFilters}
        totalItems={totalItems}
        onClearFilters={clearFilters}
      />

      {/* Content */}
      {isLoading && !data ? (
        <IdeasGridSkeleton />
      ) : isError ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-3">
          <p className="text-sm text-gray-300">
            Не удалось загрузить идеи проектов.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
          >
            Повторить
          </button>
        </div>
      ) : ideas.length === 0 ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto">
            <FiLayers className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-base font-semibold text-white">
              {hasActiveFilters
                ? "По выбранным фильтрам ничего не найдено"
                : "Идей пока нет"}
            </h2>
            <p className="text-sm text-gray-400">
              {hasActiveFilters
                ? "Попробуйте ослабить фильтры или сбросить поиск."
                : "Станьте первым, кто добавит свою идею и соберёт отзывы сообщества."}
            </p>
          </div>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
            >
              Сбросить фильтры
            </button>
          ) : (
            <PrimaryButton onClick={openCreateModal} className="mx-auto">
              <FiPlus className="w-4 h-4" />
              <span>Добавить первую идею</span>
            </PrimaryButton>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-stretch">
          {ideas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              onEdit={openEditModal}
              onOpen={setSelectedIdea}
              selectedTechStack={techStack}
              onTechClick={toggleTech}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={goToPage}
          disabled={isFetching}
        />
      )}
    </div>
  );
};

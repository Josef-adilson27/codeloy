"use client";

import { useEffect, useState } from "react";
import { FiBookOpen, FiPlus } from "react-icons/fi";
import { useGetArticles } from "@/api/articles/articles.hooks";
import type {
  Article,
  ArticleSortField,
  ArticleSortOrder,
} from "@/api/articles/types";
import { usePagination } from "@/hooks/usePagination";

import { Pagination } from "@/components/ui/Pagination";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useDebounce } from "@/hooks/data/useDebounce";
import { ArticleCard } from "./ArticleCard";
import { ArticleFormModal } from "./ArticleFormModal";
import { ArticlesFilters } from "./ArticlesFilters";
import { pluralizeRu } from "./constants";
import { ArticlesGridSkeleton } from "../skeletons";

export const ArticlesContainer = () => {
  const { user } = useAppUserData();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 450);

  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState<ArticleSortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<ArticleSortOrder>("desc");
  const [tags, setTags] = useState<string[]>([]);
  const [onlyMine, setOnlyMine] = useState(false);
  const [onlyDrafts, setOnlyDrafts] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);

  const {
    page,
    limit,
    totalPages,
    setTotalItems,
    goToPage,
    resetPage,
  } = usePagination({ initialPage: 1, initialLimit: 8 });

  const { data, isLoading, isFetching, isError, refetch } = useGetArticles({
    page,
    limit,
    search: debouncedSearch || undefined,
    category: category || undefined,
    tags: tags.length > 0 ? tags : undefined,
    authorId: onlyMine && user?.id ? user.id : undefined,
    onlyDrafts: onlyDrafts ? true : undefined,
    sortBy,
    sortOrder,
  });

  const articles = data?.items ?? [];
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
    tags,
    onlyMine,
    onlyDrafts,
    sortBy,
    sortOrder,
    resetPage,
  ]);

  const hasActiveFilters = Boolean(
    debouncedSearch || category || tags.length > 0 || onlyMine || onlyDrafts,
  );

  const clearFilters = () => {
    setSearchInput("");
    setCategory("");
    setTags([]);
    setOnlyMine(false);
    setOnlyDrafts(false);
  };

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const addCustomTag = (tag: string) => {
    setTags((prev) => (prev.includes(tag) ? prev : [...prev, tag]));
  };

  const openCreateModal = () => {
    setEditingArticle(null);
    setIsModalOpen(true);
  };

  const openEditModal = (article: Article) => {
    setEditingArticle(article);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Статьи
            </h1>
            {!isLoading && (
              <span className="text-xs text-gray-400 tabular-nums">
                · {totalItems}{" "}
                {pluralizeRu(totalItems, ["статья", "статьи", "статей"])}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-400 max-w-2xl">
            Технические заметки, разборы архитектуры и опыт команды в формате
            Markdown. Делитесь знаниями и обсуждайте публикации.
          </p>
        </div>

        <PrimaryButton
          onClick={openCreateModal}
          className="whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" />
          <span>Написать статью</span>
        </PrimaryButton>
      </div>

      {/* Filters */}
      <ArticlesFilters
        searchInput={searchInput}
        debouncedSearch={debouncedSearch}
        onSearchChange={setSearchInput}
        category={category}
        onCategoryChange={setCategory}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        sortOrder={sortOrder}
        onSortOrderToggle={() =>
          setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
        }
        tags={tags}
        onToggleTag={toggleTag}
        onAddCustomTag={addCustomTag}
        onlyMine={onlyMine}
        onToggleOnlyMine={() => setOnlyMine((prev) => !prev)}
        onlyDrafts={onlyDrafts}
        onToggleOnlyDrafts={() => setOnlyDrafts((prev) => !prev)}
        hasActiveFilters={hasActiveFilters}
        totalItems={totalItems}
        onClearFilters={clearFilters}
      />

      {/* Content */}
      {isLoading && !data ? (
        <ArticlesGridSkeleton />
      ) : isError ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-3">
          <p className="text-sm text-gray-300">
            Не удалось загрузить список статей.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
          >
            Повторить
          </button>
        </div>
      ) : articles.length === 0 ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto">
            <FiBookOpen className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-base font-semibold text-white">
              {hasActiveFilters
                ? "По выбранным фильтрам ничего не найдено"
                : "Статей пока нет"}
            </h2>
            <p className="text-sm text-gray-400">
              {hasActiveFilters
                ? "Попробуйте изменить запрос или сбросить активные фильтры."
                : "Опубликуйте первую статью в Markdown — поделитесь решением задачи или опытом."}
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
              <span>Написать первую статью</span>
            </PrimaryButton>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onEdit={openEditModal}
              onTagClick={addCustomTag}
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

      <ArticleFormModal
        isOpen={isModalOpen}
        editingArticle={editingArticle}
        onClose={() => {
          setIsModalOpen(false);
          setEditingArticle(null);
        }}
      />
    </div>
  );
};

"use client";

import { useEffect, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiBookOpen,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { useGetArticles } from "@/api/articles/articles.hooks";
import type {
  Article,
  ArticleSortField,
  ArticleSortOrder,
} from "@/api/articles/types";

import { Pagination } from "@/components/ui/Pagination";
import { useDebounce } from "@/hooks/data/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import { pluralizeRu } from "@/components/aricles/constants";
import { ArticlesGridSkeleton } from "@/components/skeletons";
import { ArticleCard } from "@/components/aricles/ArticleCard";
import { ArticleFormModal } from "@/components/aricles/ArticleFormModal";

interface UserArticlesTabProps {
  userId: string;
  authorName?: string;
}

export const UserArticles = ({ userId, authorName }: UserArticlesTabProps) => {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 400);
  const [sortBy, setSortBy] = useState<ArticleSortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<ArticleSortOrder>("desc");
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { page, limit, totalPages, setTotalItems, goToPage, resetPage } =
    usePagination({ initialPage: 1, initialLimit: 3 });

  const { data, isLoading, isFetching, isError, refetch } = useGetArticles(
    {
      authorId: userId,
      page,
      limit,
      search: debouncedSearch || undefined,
      sortBy,
      sortOrder,
    },
    { enabled: Boolean(userId) },
  );

  const articles = data?.items ?? [];
  const totalItems = data?.total ?? 0;

  useEffect(() => {
    if (data?.total !== undefined) {
      setTotalItems(data.total);
    }
  }, [data?.total, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [debouncedSearch, sortBy, sortOrder, resetPage]);

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Заголовок и панель поиска/сортировки */}
      <div className="card-primary p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <FiBookOpen className="w-4 h-4 text-blue-400 shrink-0" />
            <h2 className="text-base sm:text-lg font-semibold text-white">
              Статьи {authorName ? `автора ${authorName}` : "пользователя"}
            </h2>
            {!isLoading && (
              <span className="text-xs text-gray-400 tabular-nums">
                · {totalItems}{" "}
                {pluralizeRu(totalItems, ["статья", "статьи", "статей"])}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <FiSearch className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Поиск по статьям автора..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-gray-900/70 border border-gray-800 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500/60"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput("")}
                aria-label="Очистить поиск"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                <FiX className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ArticleSortField)}
              aria-label="Сортировка статей"
              className="px-3 py-2 rounded-lg bg-gray-900/70 border border-gray-800 text-sm text-gray-200 focus:outline-none focus:border-blue-500/60"
            >
              <option value="createdAt">По дате</option>
              <option value="likesCount">По лайкам</option>
              <option value="readTimeMinutes">По времени чтения</option>
              <option value="title">По названию</option>
            </select>

            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
              }
              title={sortOrder === "desc" ? "По убыванию" : "По возрастанию"}
              aria-label="Изменить направление сортировки"
              className="p-2 rounded-lg bg-gray-900/70 border border-gray-800 text-gray-300 hover:text-white hover:border-gray-700 transition-colors cursor-pointer"
            >
              {sortOrder === "desc" ? (
                <FiArrowDown className="w-4 h-4" />
              ) : (
                <FiArrowUp className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Контент */}
      {isLoading && !data ? (
        <ArticlesGridSkeleton count={4} />
      ) : isError ? (
        <div className="card-primary p-8 text-center space-y-3">
          <p className="text-sm text-gray-300">
            Не удалось загрузить статьи пользователя.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm text-white transition-colors cursor-pointer"
          >
            Повторить
          </button>
        </div>
      ) : articles.length === 0 ? (
        <div className="card-primary p-10 text-center space-y-2">
          <FiBookOpen className="w-8 h-8 mx-auto text-gray-600" />
          <p className="text-sm font-medium text-gray-300">
            {debouncedSearch
              ? "По вашему запросу статей не найдено"
              : "Автор пока не опубликовал статей"}
          </p>
          {debouncedSearch && (
            <button
              type="button"
              onClick={() => setSearchInput("")}
              className="mt-2 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs text-gray-200 transition-colors cursor-pointer"
            >
              Сбросить поиск
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-1 gap-5 items-start">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pt-2 flex justify-center">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={goToPage}
            disabled={isFetching}
          />
        </div>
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

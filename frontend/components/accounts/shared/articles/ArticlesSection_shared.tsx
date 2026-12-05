"use client";
import {
  Article,
  ArticleSortField,
  ArticleSortOrder,
} from "@/api/articles/types";
import { User } from "@/api/auth/types";
import { ArticleCard } from "@/components/accounts/shared/articles/ArticleCard_shared";

import { pluralizeRu } from "@/components/aricles/constants";
import { Pagination } from "@/components/ui/Pagination";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useDebounce } from "@/hooks/data/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import { useEffect, useMemo, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiBookOpen,
  FiImage,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { SharedEmptyState } from "../SharedEmptyState";
import { ProfileSectionWrapper_shared } from "../ProfileSectionWrapper_shared";

export const ArticlesSection_shared = ({ user }: { user?: User }) => {
  const { user: currentUser } = useAppUserData();

  const targetUser = user ?? currentUser;

  const isOwn = targetUser.id === currentUser.id;

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 400);

  const [sortBy, setSortBy] = useState<ArticleSortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<ArticleSortOrder>("desc");
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);

  const { page, limit, totalPages, setTotalItems, goToPage, resetPage } =
    usePagination({ initialPage: 1, initialLimit: 3 });

  const articles = targetUser.articles ?? [];

  const totalCount = articles.length;

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
  };

  return (
    <ProfileSectionWrapper_shared
      title="Статьи"
      subtitle={`Технические статьи и заметки (${totalCount})`}
      icon={FiImage}
      headerAction={""}
    >
      {articles.length === 0 ? (
        <>
          <div className="">
            {debouncedSearch ? (
              "По вашему запросу статей не найдено"
            ) : (
              <SharedEmptyState
                icon={FiBookOpen}
                title="Пока статей не добавлено"
                subTitle=""
              />
            )}
          </div>
          {debouncedSearch && (
            <button
              type="button"
              onClick={() => setSearchInput("")}
              className="mt-2 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs text-gray-200 transition-colors cursor-pointer"
            >
              Сбросить поиск
            </button>
          )}
        </>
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
            disabled={false}
          />
        </div>
      )}
    </ProfileSectionWrapper_shared>
  );
};

"use client";

import { useEffect, useMemo } from "react";
import { FiBookOpen } from "react-icons/fi";
import { User } from "@/api/auth/types";
import { ArticleCard } from "@/components/accounts/shared/articles/ArticleCard";
import { Pagination } from "@/components/ui/Pagination";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { usePagination } from "@/hooks/usePagination";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { ProfileSection } from "../layout/ProfileSection";

export const ArticlesSection = ({ user }: { user?: User }) => {
  
  const { user: currentUser } = useAppUserData();
  const targetUser = user ?? currentUser;
  const articles = targetUser.articles ?? user?.articles;

  const { page, limit, totalPages, setTotalItems, goToPage, resetPage } =
    usePagination({ initialPage: 1, initialLimit: 2 });

  useEffect(() => {
    setTotalItems(articles.length);
    resetPage();
  }, [articles.length, setTotalItems, resetPage]);

  const visibleArticles = useMemo(() => {
    const startIndex = (page - 1) * limit;
    return articles.slice(startIndex, startIndex + limit);
  }, [articles, page, limit]);

  return (
    <ProfileSection
      title="Статьи"
      subtitle={`Технические статьи и заметки (${articles.length})`}
      icon={FiBookOpen}
    >
      {articles.length === 0 ? (
        <ProfileEmptyState
          icon={FiBookOpen}
          title="Пока статей не добавлено"
        />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-5 items-start">
            {visibleArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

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
        </div>
      )}
    </ProfileSection>
  );
};

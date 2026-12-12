"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiBookOpen, FiPlus } from "react-icons/fi";
import { useGetArticles } from "@/api/articles/articles.hooks";
import type { Article } from "@/api/articles/types";
import { User } from "@/api/auth/types";
import { ArticleCard } from "@/components/accounts/shared/articles/ArticleCard";
import { ArticlesSkeleton } from "@/components/skeletons/ArticlesSkeleton";
import { Pagination } from "@/components/ui/Pagination";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { usePagination } from "@/hooks/usePagination";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { ProfileErrorState } from "../layout/ProfileErrorState";
import { ProfileSection } from "../layout/ProfileSection";

export const ArticlesSection = ({ user }: { user?: User }) => {
  const router = useRouter();
  const { user: currentUser } = useAppUserData();
  const targetUser = user ?? currentUser;
  const isOwn = targetUser.id === currentUser.id;
  const canManage = isOwn || currentUser.role === "ADMIN";

  const { page, limit, totalPages, setTotalItems, goToPage } = usePagination({
    initialPage: 1,
    initialLimit: 4,
  });

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetArticles(
      {
        authorId: targetUser.id,
        page,
        limit,
        sortBy: "createdAt",
        sortOrder: "desc",
      },
      { enabled: Boolean(targetUser?.id) },
    );

  const fallbackArticles = targetUser.articles ?? [];
  const articles = data?.items ?? fallbackArticles;
  const totalCount = data?.total ?? fallbackArticles.length;

  useEffect(() => {
    if (data?.total !== undefined) {
      setTotalItems(data.total);
    } else {
      setTotalItems(fallbackArticles.length);
    }
  }, [data?.total, fallbackArticles.length, setTotalItems]);

  const openCreatePage = () => {
    router.push("/profile/articles/create");
  };

  const openEditPage = (article: Article) => {
    router.push(`/profile/articles/${article.id}/edit`);
  };

  const headerAction = isOwn ? (
    <PrimaryButton
      type="button"
      variant="primary"
      onClick={openCreatePage}
      className="!py-1.5 !px-3 text-xs sm:text-sm whitespace-nowrap"
    >
      <FiPlus className="w-3.5 h-3.5" />
      <span>Написать статью</span>
    </PrimaryButton>
  ) : null;

  return (
    <ProfileSection
      title="Статьи"
      subtitle={`Технические статьи и заметки (${totalCount})`}
      icon={FiBookOpen}
      headerAction={headerAction}
    >
      {isLoading && !data ? (
        <ArticlesSkeleton count={2} />
      ) : isError ? (
        <ProfileErrorState
          message={error?.message || "Не удалось загрузить статьи"}
          onRetry={() => refetch()}
        />
      ) : articles.length === 0 ? (
        <ProfileEmptyState
          icon={FiBookOpen}
          title="Пока статей не добавлено"
          subtitle={
            isOwn
              ? "Опубликуйте первую статью или техническую заметку в Markdown"
              : "Пользователь ещё не опубликовал статьи"
          }
          action={
            isOwn ? (
              <PrimaryButton
                type="button"
                variant="primary"
                onClick={openCreatePage}
              >
                <FiPlus className="w-3.5 h-3.5" />
                <span>Написать первую статью</span>
              </PrimaryButton>
            ) : null
          }
        />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-5 items-stretch">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onEdit={canManage ? openEditPage : undefined}
              />
            ))}
          </div>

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
        </div>
      )}
    </ProfileSection>
  );
};

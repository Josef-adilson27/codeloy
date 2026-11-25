import { ArticleDetailContainer } from "@/components/aricles/ArticleDetailContainer";
import { ArticleDetailSkeleton } from "@/components/skeletons";
import { Suspense } from "react";

interface ArticleDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { id } = await params;
  return (
    <Suspense fallback={<ArticleDetailSkeleton />}>
      <ArticleDetailContainer articleId={id} />
    </Suspense>
  );
}

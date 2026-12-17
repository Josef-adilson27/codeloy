import { ArticleDynamicPageContainer } from "@/components/articles/ArticleDynamicPageContainer";


interface ArticleDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { id } = await params;
  return (
      <ArticleDynamicPageContainer articleId={id} />
  );
}

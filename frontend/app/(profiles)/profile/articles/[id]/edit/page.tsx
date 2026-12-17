import { ArticleEditorPageContainer } from "@/components/articles/ArticleEditorPageContainer";

interface EditArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({
  params,
}: EditArticlePageProps) {
  const { id } = await params;
  return <ArticleEditorPageContainer articleId={id} />;
}

import { IdeaDynamicPageContainer } from "@/components/ideas/IdeaDynamicPageContainer";

interface IdeaDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function IdeaDetailPage({ params }: IdeaDetailPageProps) {
  const { id } = await params;
  return <IdeaDynamicPageContainer ideaId={id} />;
}

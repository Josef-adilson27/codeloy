import { IdeaEditorPageContainer } from "@/components/ideas/IdeaEditorPageContainer";

interface EditIdeaPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditIdeaPage({ params }: EditIdeaPageProps) {
  const { id } = await params;
  return <IdeaEditorPageContainer ideaId={id} />;
}

import { ExperienceEditorPageContainer } from "@/components/accounts/shared/experince/ExperienceEditorPageContainer";

interface EditExperiencePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditExperiencePage({
  params,
}: EditExperiencePageProps) {
  const { id } = await params;
  return <ExperienceEditorPageContainer experienceId={id} />;
}
